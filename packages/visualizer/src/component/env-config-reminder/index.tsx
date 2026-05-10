import { ExclamationCircleFilled } from '@ant-design/icons';
import { useEnvConfig } from '../../store/store';
import { EnvConfig } from '../env-config';

import './index.less';

interface EnvConfigReminderProps {
  className?: string;
}

export const EnvConfigReminder: React.FC<EnvConfigReminderProps> = ({
  className = '',
}) => {
  const { config } = useEnvConfig();
  const configAlreadySet = Object.keys(config || {}).length >= 1;

  if (configAlreadySet) {
    return null;
  }

  return (
    <div className={`env-config-reminder ${className}`}>
      <ExclamationCircleFilled className="reminder-icon" />
      <span className="reminder-text">
        使用前请先配置环境变量（模型 Key 等）。
      </span>
      <EnvConfig mode="text" showTooltipWhenEmpty={false} />
    </div>
  );
};
