import { ConfigProvider, theme } from 'antd';
import './App.module.scss';
import SubscriptionApp from './components/SubscriptionApp';

const customTheme = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: '#7c3aed', // Purple from synd.rocks
    colorSecondary: '#22d3ee', // Cyan
    colorBgBase: '#070b16', // Dark background
    colorTextBase: '#eef2ff', // Light text
    colorBgContainer: '#0f1830', // Slightly lighter bg
  },
};

function App() {
  return (
    <ConfigProvider theme={customTheme}>
      <SubscriptionApp />
    </ConfigProvider>
  );
}

export default App;
