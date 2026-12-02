<?php
declare(strict_types=1);
require_once __DIR__ . '/../public/api/lead-delivery.php';

function verifyDelivery(bool $value, string $message): void {
  if (!$value) throw new RuntimeException($message);
}

$leadId = str_repeat('a', 24);
$calls = [];
$accepted = anfasDeliverLead($leadId, function () use (&$calls): void { $calls[] = 'office'; });
verifyDelivery($accepted['ok'] && $accepted['accepted'], 'ordinary request accepted');
verifyDelivery($accepted['leadId'] === $leadId, 'acceptance carries correlation identifier');
verifyDelivery($accepted['priceDelivery'] === 'not_requested', 'no client price delivery for ordinary request');
verifyDelivery($calls === ['office'], 'office notified once');

$calls = [];
$sent = anfasDeliverLead($leadId,
  function () use (&$calls): void { $calls[] = 'office'; },
  function () use (&$calls): void { $calls[] = 'client'; }
);
verifyDelivery($sent['ok'] && $sent['priceDelivery'] === 'sent', 'price accepted by transport');
verifyDelivery($calls === ['office', 'client'], 'office always precedes client');

$calls = [];
$partial = anfasDeliverLead($leadId,
  function () use (&$calls): void { $calls[] = 'office'; },
  function () use (&$calls): void { $calls[] = 'client'; throw new RuntimeException('private SMTP details'); }
);
verifyDelivery($partial['ok'] && $partial['accepted'], 'client failure does not cancel accepted enquiry');
verifyDelivery($partial['priceDelivery'] === 'failed', 'client failure stays visible');
verifyDelivery($calls === ['office', 'client'], 'no retry of office notification');
verifyDelivery(!str_contains(json_encode($partial), 'private'), 'transport details are not exposed');

$calls = [];
$failed = anfasDeliverLead($leadId,
  function () use (&$calls): void { $calls[] = 'office'; throw new RuntimeException('private SMTP details'); },
  function () use (&$calls): void { $calls[] = 'client'; }
);
verifyDelivery(!$failed['ok'] && !$failed['accepted'], 'office failure is not acceptance');
verifyDelivery($calls === ['office'], 'client delivery not attempted after office failure');
verifyDelivery(!isset($failed['leadId']), 'failed request has no accepted identifier');
verifyDelivery(!str_contains(json_encode($failed), 'private'), 'failed transport details stay private');
echo "Lead delivery checks passed without mail or network calls\n";
