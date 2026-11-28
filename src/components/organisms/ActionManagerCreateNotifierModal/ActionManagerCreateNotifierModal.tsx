import React, { useEffect, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from '../../atoms/Button';
import { Input } from '../../atoms/Input';
import { Modal } from '../../atoms/Modal';
import { Select } from '../../atoms/Select';
import { Textarea } from '../../atoms/Textarea';

export interface ActionManagerNotifierConfigPayload {
  notifier: string;
  topic: string;
  description?: string;
  rules: Record<string, number>;
  actions: Array<{
    type: string;
    params: {
      provider: string;
      webhookURL: string;
      message: string;
    };
  }>;
  enabled: boolean;
  throttlePeriodMinutes?: number;
  throttlePermitsPerPeriod?: number;
}

export interface ActionManagerCreateNotifierModalProps {
  isOpen: boolean;
  jobName: string;
  topic: string;
  defaultWebhookUrl?: string;
  onClose: () => void;
  onSubmit: (payload: ActionManagerNotifierConfigPayload) => Promise<void> | void;
}

const RULE_OPERATOR_OPTIONS = [
  { value: '$gt', label: 'Greater Than (>)' },
  { value: '$gte', label: 'Greater Than or Equal (≥)' },
  { value: '$lt', label: 'Less Than (<)' },
  { value: '$lte', label: 'Less Than or Equal (≤)' },
  { value: '$eq', label: 'Equal (=)' },
];

export const ActionManagerCreateNotifierModal: React.FC<ActionManagerCreateNotifierModalProps> = ({
  isOpen,
  jobName,
  topic,
  defaultWebhookUrl = '',
  onClose,
  onSubmit,
}) => {
  const [description, setDescription] = useState('');
  const [ruleOperator, setRuleOperator] = useState('$gte');
  const [ruleValue, setRuleValue] = useState('1');
  const [webhookUrl, setWebhookUrl] = useState(defaultWebhookUrl);
  const [messageTemplate, setMessageTemplate] = useState(`Job "${jobName}" metric alert: \${value}`);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDescription('');
      setRuleOperator('$gte');
      setRuleValue('1');
      setWebhookUrl(defaultWebhookUrl);
      setMessageTemplate(`Job "${jobName}" metric alert: \${value}`);
      setError(null);
      setSubmitting(false);
    }
  }, [isOpen, jobName, defaultWebhookUrl]);

  const handleSubmit = async () => {
    if (!ruleValue.trim() || Number.isNaN(Number(ruleValue))) {
      setError('Rule value must be a valid number');
      return;
    }
    if (!webhookUrl.trim()) {
      setError('Webhook URL is required');
      return;
    }
    if (!messageTemplate.trim()) {
      setError('Message template is required');
      return;
    }

    const payload: ActionManagerNotifierConfigPayload = {
      notifier: jobName,
      topic,
      rules: {
        [ruleOperator]: Number(ruleValue),
      },
      actions: [
        {
          type: 'call',
          params: {
            provider: 'SLACK',
            webhookURL: webhookUrl.trim(),
            message: messageTemplate.trim(),
          },
        },
      ],
      enabled: true,
      throttlePeriodMinutes: 5,
      throttlePermitsPerPeriod: 1,
    };

    if (description.trim()) {
      payload.description = description.trim();
    }

    try {
      setError(null);
      setSubmitting(true);
      await onSubmit(payload);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Failed to create notifier configuration. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Notifier Configuration"
      maxWidth="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} loading={submitting}>
            Create Notifier
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4 font-sans">
        {error && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Notifier Name"
            value={jobName}
            disabled
            required
            helperText="Uses job name as notifier name (read-only)"
          />
          <Input
            label="Topic"
            value={topic}
            disabled
            helperText="Auto-generated from job name (read-only)"
          />
        </div>

        <Textarea
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          helperText="Describe when this notifier should trigger (optional)"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Rule Operator"
            value={ruleOperator}
            onChange={(e) => setRuleOperator(e.target.value)}
            options={RULE_OPERATOR_OPTIONS}
            required
          />
          <Input
            label="Rule Value"
            type="number"
            value={ruleValue}
            onChange={(e) => setRuleValue(e.target.value)}
            required
            helperText="Threshold value for the alert"
          />
        </div>

        <Input
          label="Slack Webhook URL"
          value={webhookUrl}
          onChange={(e) => setWebhookUrl(e.target.value)}
          required
          helperText="Slack webhook endpoint for notifications"
        />

        <Textarea
          label="Message Template"
          value={messageTemplate}
          onChange={(e) => setMessageTemplate(e.target.value)}
          rows={3}
          required
          helperText="Use ${value} as placeholder for the metric value"
        />

        <p className="text-xs text-secondary-500 dark:text-secondary-400">
          <strong className="font-semibold text-secondary-700 dark:text-secondary-300">
            Throttling:
          </strong>{' '}
          Notifications are limited to 1 per 5 minutes by default to prevent spam.
        </p>
      </div>
    </Modal>
  );
};

ActionManagerCreateNotifierModal.displayName = 'ActionManagerCreateNotifierModal';
export default ActionManagerCreateNotifierModal;
