<?php
declare(strict_types=1);

/**
 * Transport acceptance and client price delivery are separate outcomes.
 * Callbacks allow the complete sequence to be checked without sending mail.
 * Acceptance does not prove that the office has read the message.
 *
 * @return array<string, mixed>
 */
function anfasDeliverLead(string $leadId, callable $notifyOffice, ?callable $deliverPrice = null): array {
  try {
    $notifyOffice();
  } catch (Throwable $e) {
    return ['ok' => false, 'accepted' => false, 'error' => 'Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.'];
  }

  $priceDelivery = 'not_requested';
  if ($deliverPrice !== null) {
    try {
      $deliverPrice();
      $priceDelivery = 'sent';
    } catch (Throwable $e) {
      $priceDelivery = 'failed';
    }
  }

  return [
    'ok' => true,
    'accepted' => true,
    'leadId' => $leadId,
    'priceDelivery' => $priceDelivery,
  ];
}
