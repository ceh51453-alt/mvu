import { useDataStore } from '@/store';
import type { ExtraModelRequestOverrides } from '@/function/update/extra_model_preset';

let current_request_overrides: ExtraModelRequestOverrides | null = null;

export function setExtraModelRequestOverrides(
    overrides: ExtraModelRequestOverrides | null | undefined
) {
    current_request_overrides =
        overrides && Object.keys(overrides).length > 0 ? { ...overrides } : null;
}

export function clearExtraModelRequestOverrides() {
    current_request_overrides = null;
}

export function applyExtraModelRequestOverrides(generate_data: Record<string, any>) {
    const store = useDataStore();
    if (!store.runtimes.is_during_extra_analysis) {
        return;
    }

    const overrides = current_request_overrides;

    // Use overrides if provided (e.g. from preset), otherwise fall back to panel settings
    const max_tokens = overrides?.max_tokens ?? store.settings.额外模型解析配置.最大回复token数;
    if (max_tokens !== undefined) {
        generate_data.max_tokens = max_tokens;
        generate_data.max_completion_tokens =
            overrides?.max_completion_tokens ?? max_tokens;
    }

    const temperature = overrides?.temperature ?? store.settings.额外模型解析配置.温度;
    if (temperature !== undefined) {
        generate_data.temperature = temperature;
    }

    const frequency_penalty = overrides?.frequency_penalty ?? store.settings.额外模型解析配置.频率惩罚;
    if (frequency_penalty !== undefined) {
        generate_data.frequency_penalty = frequency_penalty;
    }

    const presence_penalty = overrides?.presence_penalty ?? store.settings.额外模型解析配置.存在惩罚;
    if (presence_penalty !== undefined) {
        generate_data.presence_penalty = presence_penalty;
    }

    const top_p = overrides?.top_p ?? store.settings.额外模型解析配置.top_p;
    if (top_p !== undefined) {
        generate_data.top_p = top_p;
    }

    const top_k = overrides?.top_k ?? store.settings.额外模型解析配置.top_k;
    if (top_k !== undefined) {
        generate_data.top_k = top_k;
    }

    const repetition_penalty = overrides?.repetition_penalty;
    if (repetition_penalty !== undefined) {
        generate_data.repetition_penalty = repetition_penalty;
    }

    const min_p = overrides?.min_p;
    if (min_p !== undefined) {
        generate_data.min_p = min_p;
    }

    const top_a = overrides?.top_a;
    if (top_a !== undefined) {
        generate_data.top_a = top_a;
    }
}

