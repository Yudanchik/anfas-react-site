import type { CalculatorLeadContext } from '../model/calculator-lead-context'
import { captureLeadAttribution } from '@/shared/lib/lead-attribution'
import { reachGoal } from '@/shared/lib/yandex-metrika/reach-goal'
import { automaticAcquisitionParams } from '@/shared/lib/yandex-metrika/acquisition'

import { briefServiceOptions, type BriefService } from '../model/brief.form'
import type { BriefFormValues } from '../model/brief.schema'
import type { ModalIntent } from '../model/lead-modal'

export type { CalculatorLeadContext }

export type SubmitLeadPayload = BriefFormValues & {
  intent?: ModalIntent
  source?: string
  page?: string
  company?: string
  /** Unix-время (в секундах) монтажа формы — используется backend для антиспам-проверки. */
  startedAt?: number
  calculator?: CalculatorLeadContext
}

export type SubmitLeadResult =
  | {
      ok: true
      accepted: boolean
      leadId?: string
      priceDelivery?: 'sent' | 'failed' | 'not_requested'
    }
  | { ok: false; error: string; status?: number }

const DEFAULT_ENDPOINT = '/api/lead.php'

function resolveEndpoint() {
  const fromEnv = import.meta.env.VITE_LEAD_API_URL
  if (typeof fromEnv === 'string' && fromEnv.trim()) {
    return fromEnv.trim()
  }
  return DEFAULT_ENDPOINT
}

export function getServiceLabel(service: BriefService) {
  return briefServiceOptions.find((option) => option.value === service)?.label ?? service
}

export async function submitLead(payload: SubmitLeadPayload): Promise<SubmitLeadResult> {
  const endpoint = resolveEndpoint()

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        phone: payload.phone,
        service: payload.service,
        wishes: payload.wishes ?? '',
        email: payload.email ?? '',
        intent: payload.intent ?? '',
        source: payload.source ?? 'site',
        page: payload.page ?? (typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : ''),
        attribution: captureLeadAttribution(),
        sourceSelfReported: payload.sourceSelfReported ?? '',
        company: payload.company ?? '',
        startedAt: payload.startedAt ?? 0,
        calculator: payload.calculator ?? null,
      }),
    })

    const data = (await response.json().catch(() => null)) as {
      ok?: boolean
      error?: string
      accepted?: boolean
      leadId?: unknown
      priceDelivery?: unknown
    } | null

    if (!response.ok || !data?.ok) {
      return {
        ok: false,
        status: response.status,
        error: data?.error || 'Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.',
      }
    }

    // Older successful responses have no accepted field. Explicit spam drops do.
    const accepted = data.accepted !== false
    const leadId =
      accepted && typeof data.leadId === 'string' && /^[a-f0-9]{24}$/.test(data.leadId)
        ? data.leadId
        : undefined
    const priceDelivery =
      data.priceDelivery === 'sent' || data.priceDelivery === 'failed' || data.priceDelivery === 'not_requested'
        ? data.priceDelivery
        : undefined

    if (accepted) {
      reachGoal('lead_form_success', {
        ...automaticAcquisitionParams(captureLeadAttribution()),
        service: payload.service,
        form_source: payload.source ?? 'site',
        source_self_reported: payload.sourceSelfReported ?? '',
        ...(leadId ? { lead_id: leadId } : {}),
        ...(priceDelivery ? { price_delivery: priceDelivery } : {}),
      })
    }
    return { ok: true, accepted, leadId, priceDelivery }
  } catch {
    return {
      ok: false,
      error: 'Нет связи с сервером. Проверьте интернет или позвоните нам.',
    }
  }
}
