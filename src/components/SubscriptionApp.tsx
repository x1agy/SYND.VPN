import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Card, Button, Select, message } from 'antd';
import { DollarOutlined } from '@ant-design/icons';
import {
  useCreateSubscriptionMutation,
  useGetUserQuery,
} from '../store/remnawaveApi';
import { useCreateInvoiceMutation } from '../store/lavaApi';
import type { RootState } from '../store';
import { setTelegramUser, clearTelegramUser } from '../store/userSlice';
import TelegramLogin from './TelegramLogin';
import styles from './SubscriptionApp.module.scss';

const { Option } = Select;

interface Plan {
  id: string;
  name: string;
  price: number;
  duration: string;
}

const plans: Plan[] = [
  { id: '1', name: 'Monthly', price: 5, duration: '1 month' },
  { id: '2', name: 'Quarterly', price: 12, duration: '3 months' },
  { id: '3', name: 'Yearly', price: 40, duration: '1 year' },
];

const SubscriptionApp: React.FC = () => {
  const dispatch = useDispatch();
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  const telegramUser = useSelector(
    (state: RootState) => state.user.telegramUser
  );
  const [createSubscription, { isLoading: subLoading }] =
    useCreateSubscriptionMutation();
  const [createInvoice, { isLoading: invLoading }] = useCreateInvoiceMutation();
  const { data: user } = useGetUserQuery(telegramUser?.id ?? '', {
    skip: !telegramUser?.id,
  });

  useEffect(() => {
    const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
    if (tgUser) {
      dispatch(
        setTelegramUser({
          id: tgUser.id.toString(),
          username: tgUser.username,
          firstName: tgUser.first_name,
          lastName: tgUser.last_name,
        })
      );
    } else {
      dispatch(clearTelegramUser());
    }
  }, [dispatch]);

  const handlePayment = async () => {
    if (!selectedPlan || !telegramUser?.id) {
      message.error('Please select a plan and ensure TG user is available');
      return;
    }
    try {
      const subData = {
        userId: telegramUser.id,
        planId: selectedPlan.id,
        amount: selectedPlan.price,
      };
      const subscription = await createSubscription(subData).unwrap();

      const invData = {
        amount: selectedPlan.price,
        currency: 'USD',
        description: `VPN Subscription ${selectedPlan.name}`,
        metadata: { subscriptionId: subscription.id },
      };
      const invoice = await createInvoice(invData).unwrap();

      window.Telegram.WebApp.openLink(invoice.payUrl);
      message.success('Redirecting to payment...');
    } catch (error) {
      console.error(error);
      message.error('Payment failed');
    }
  };

  if (!telegramUser?.id) {
    return <TelegramLogin />;
  }

  return (
    <div className={styles.app}>
      <Card title='SYND VPN Subscription' className={styles.card}>
        {user && (
          <p>
            Welcome,{' '}
            {user.username || telegramUser.firstName || 'Telegram user'}!
          </p>
        )}
        <Select
          placeholder='Select a plan'
          style={{ width: '100%' }}
          onChange={(value: string) => {
            const plan = plans.find((p) => p.id === value);
            setSelectedPlan(plan || null);
          }}
        >
          {plans.map((plan) => (
            <Option key={plan.id} value={plan.id}>
              {plan.name} - ${plan.price} ({plan.duration})
            </Option>
          ))}
        </Select>
        <Button
          type='primary'
          icon={<DollarOutlined />}
          onClick={handlePayment}
          loading={subLoading || invLoading}
          disabled={!selectedPlan}
          className={styles.payButton}
        >
          Pay Now
        </Button>
      </Card>
    </div>
  );
};

export default SubscriptionApp;
