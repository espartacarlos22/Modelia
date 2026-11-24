import walletUsdt from '../assets/images/todays-sales/wallet-usdt.png';

export interface SaleItem {
  id?: number;
  icon: string;
  title: string;
  subtitle: string;
  increment: string;
  color: string;
}

const fundData: SaleItem[] = [
  {
    id: 1,
    icon: walletUsdt,
    title: '500',
    subtitle: 'Saldo Total',
    increment: '10 minutos',
    color: '#FFFFFF'
  }
];

export default fundData;