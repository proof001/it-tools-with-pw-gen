<script setup lang="ts">
import { generatePassphrase } from './password-generator.service';
import { useCopy } from '@/composable/copy';
import { useQueryParam } from '@/composable/queryParams';
import { computedRefreshable } from '@/composable/computedRefreshable';

const wordCount = useQueryParam({ name: 'wordCount', defaultValue: 4 });
const includeSpecialChars = useQueryParam({ name: 'includeSpecial', defaultValue: true });
const includeNumbers = useQueryParam({ name: 'includeNumbers', defaultValue: true });
const maxTotalLength = useQueryParam({ name: 'maxLength', defaultValue: 0 });

const { t } = useI18n();

const [result, refreshPassword] = computedRefreshable(() =>
  generatePassphrase({
    wordCount: wordCount.value,
    includeSpecialChars: includeSpecialChars.value,
    includeNumbers: includeNumbers.value,
    maxTotalLength: maxTotalLength.value > 0 ? maxTotalLength.value : undefined,
  }),
);

const password = computed(() => result.value.password);
const { copy } = useCopy({ source: password, text: t('tools.password-generator.copied') });

const strengthClass = computed(() => {
  const strength = result.value.strength.toLowerCase().replace(' ', '-');
  return `strength-${strength}`;
});
</script>

<template>
  <div>
    <c-card>
      <div mb-4>
        <n-form-item :label="`${t('tools.password-generator.wordCount')} (${wordCount})`" label-placement="left">
          <n-slider v-model:value="wordCount" :step="1" :min="1" :max="10" />
        </n-form-item>

        <n-form-item
          :label="`${t('tools.password-generator.maxLength')} (${maxTotalLength === 0 ? t('tools.password-generator.noLimit') : maxTotalLength})`"
          label-placement="left"
        >
          <n-slider v-model:value="maxTotalLength" :step="1" :min="0" :max="30" />
        </n-form-item>

        <div flex justify-center gap-8 mt-4>
          <n-form-item :label="t('tools.password-generator.includeSpecial')" label-placement="left">
            <n-switch v-model:value="includeSpecialChars" />
          </n-form-item>

          <n-form-item :label="t('tools.password-generator.includeNumbers')" label-placement="left">
            <n-switch v-model:value="includeNumbers" />
          </n-form-item>
        </div>
      </div>

      <div mb-4>
        <c-input-text
          v-model:value="password"
          multiline
          :placeholder="t('tools.password-generator.passwordPlaceholder')"
          readonly
          rows="2"
          autosize
          class="password-display"
        />
      </div>

      <c-card class="strength-card" mb-4>
        <div text-center>
          <div text-sm op-70 mb-1>
            {{ t('tools.password-generator.strength') }}
          </div>
          <div text-xl font-bold :class="strengthClass">
            {{ result.strength }}
          </div>
          <div text-sm op-50 mt-1>
            {{ t('tools.password-generator.entropy') }}: {{ result.entropy }} {{ t('tools.password-generator.bits') }}
          </div>
        </div>
      </c-card>

      <div flex justify-center gap-3>
        <c-button @click="copy()">
          {{ t('tools.password-generator.button.copy') }}
        </c-button>
        <c-button @click="refreshPassword">
          {{ t('tools.password-generator.button.refresh') }}
        </c-button>
      </div>
    </c-card>
  </div>
</template>

<style scoped lang="less">
.password-display {
  ::v-deep(textarea) {
    text-align: center;
    font-family: 'Courier New', monospace;
    font-size: 1.2em;
    font-weight: 500;
    letter-spacing: 0.5px;
  }
}

.strength-card {
  background: rgba(0, 0, 0, 0.1);
}

.strength-weak {
  color: #ff4757;
}

.strength-fair {
  color: #ffa502;
}

.strength-good {
  color: #ffdd00;
}

.strength-strong {
  color: #26de81;
}

.strength-very-strong {
  color: #00d4ff;
}
</style>
