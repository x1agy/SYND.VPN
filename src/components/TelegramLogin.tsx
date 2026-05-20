import React from 'react';
import { Button, Card, Typography } from 'antd';
import styles from './TelegramLogin.module.scss';

const { Text, Title } = Typography;

interface TelegramOpenLinkWindow {
  Telegram?: {
    WebApp?: {
      openLink?: (url: string) => void;
    };
  };
}

const TELEGRAM_LOGIN_URL = 'https://t.me/syndrocks_bot';

const TelegramLogin: React.FC = () => {
  const handleLogin = () => {
    const telegram = (window as unknown as TelegramOpenLinkWindow).Telegram;
    if (telegram?.WebApp?.openLink) {
      telegram.WebApp.openLink(TELEGRAM_LOGIN_URL);
      return;
    }
    window.open(TELEGRAM_LOGIN_URL, '_blank');
  };

  return (
    <div className={styles.loginPage}>
      <Card className={styles.loginCard} title='Telegram Login Required'>
        <Title level={4}>Авторизуйтесь через Telegram</Title>
        <Text>
          Для оплаты подписки через Mini App нужен ваш Telegram-пользователь.
          Нажмите кнопку ниже, чтобы открыть бота и пройти авторизацию.
        </Text>
        <Button
          type='primary'
          className={styles.loginButton}
          onClick={handleLogin}
        >
          Войти через Telegram
        </Button>
      </Card>
    </div>
  );
};

export default TelegramLogin;
