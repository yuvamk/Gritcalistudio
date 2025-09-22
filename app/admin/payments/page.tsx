'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { 
  CreditCard, 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  Search,
  Filter,
  Download,
  Eye,
  RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Payment {
  _id: string;
  userId: string;
  userName: string;
  userEmail: string;
  amount: number;
  currency: string;
  paymentMethod: 'card' | 'upi' | 'netbanking' | 'wallet';
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  transactionId: string;
  membershipPlan: 'basic' | 'premium' | 'elite';
  planDuration: '1' | '3' | '6' | '12'; // months
  paymentDate: string;
  nextBillingDate?: string;
  description: string;
  refundAmount?: number;
  refundDate?: string;
  createdAt: string;
}

const mockPayments: Payment[] = [
  {
    _id: '1',
    userId: '1',
    userName: 'Priya Sharma',
    userEmail: 'priya.sharma@email.com',
    amount: 7999,
    currency: 'INR',
    paymentMethod: 'card',
    status: 'completed',
    transactionId: 'TXN_001_2024',
    membershipPlan: 'premium',
    planDuration: '1',
    paymentDate: '2024-01-15T10:30:00Z',
    nextBillingDate: '2024-02-15T10:30:00Z',
    description: 'Premium Membership - Monthly',
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    _id: '2',
    userId: '2',
    userName: 'Rahul Kumar',
    userEmail: 'rahul.kumar@email.com',
    amount: 3999,
    currency: 'INR',
    paymentMethod: 'upi',
    status: 'completed',
    transactionId: 'TXN_002_2024',
    membershipPlan: 'basic',
    planDuration: '1',
    paymentDate: '2024-01-10T14:20:00Z',
    nextBillingDate: '2024-02-10T14:20:00Z',
    description: 'Basic Membership - Monthly',
    createdAt: '2024-01-10T14:20:00Z'
  },
  {
    _id: '3',
    userId: '3',
    userName: 'Anjali Patel',
    userEmail: 'anjali.patel@email.com',
    amount: 15999,
    currency: 'INR',
    paymentMethod: 'netbanking',
    status: 'completed',
    transactionId: 'TXN_003_2024',
    membershipPlan: 'elite',
    planDuration: '1',
    paymentDate: '2024-01-05T09:15:00Z',
    nextBillingDate: '2024-02-05T09:15:00Z',
    description: 'Elite Membership - Monthly',
    createdAt: '2024-01-05T09:15:00Z'
  },
  {
    _id: '4',
    userId: '1',
    userName: 'Priya Sharma',
    userEmail: 'priya.sharma@email.com',
    amount: 500,
    currency: 'INR',
    paymentMethod: 'card',
    status: 'refunded',
    transactionId: 'TXN_004_2024',
    membershipPlan: 'premium',
    planDuration: '1',
    paymentDate: '2024-01-12T16:45:00Z',
    description: 'Personal Training Session',
    refundAmount: 500,
    refundDate: '2024-01-18T11:30:00Z',
    createdAt: '2024-01-12T16:45:00Z'
  }
];

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>(mockPayments);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [planFilter, setPlanFilter] = useState('all');
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [showPaymentDetails, setShowPaymentDetails] = useState(false);

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;
    const matchesPlan = planFilter === 'all' || payment.membershipPlan === planFilter;
    return matchesSearch && matchesStatus && matchesPlan;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'refunded': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'basic': return 'bg-gray-100 text-gray-800';
      case 'premium': return 'bg-blue-100 text-blue-800';
      case 'elite': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const totalRevenue = payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
  const totalRefunds = payments.filter(p => p.status === 'refunded').reduce((sum, p) => sum + (p.refundAmount || 0), 0);
  const pendingPayments = payments.filter(p => p.status === 'pending').length;
  const thisMonthRevenue = payments.filter(p => 
    p.status === 'completed' && 
    new Date(p.paymentDate).getMonth() === new Date().getMonth()
  ).reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Payment Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Track and manage all user payments and transactions
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(totalRevenue)}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">This Month</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(thisMonthRevenue)}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-primary" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Pending</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {pendingPayments}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-yellow-500" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Refunds</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(totalRefunds)}
              </p>
            </div>
            <RefreshCw className="w-8 h-8 text-red-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by user name, email, or transaction ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
              <option value="refunded">Refunded</option>
            </select>
            
            <select
              value={planFilter}
              onChange={(e) => setPlanFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Plans</option>
              <option value="basic">Basic</option>
              <option value="premium">Premium</option>
              <option value="elite">Elite</option>
            </select>
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  User & Transaction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Amount & Plan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Payment Method
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Date & Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredPayments.map((payment) => (
                <tr key={payment._id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {payment.userName}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {payment.userEmail}
                      </div>
                      <div className="text-xs text-gray-400 dark:text-gray-500">
                        ID: {payment.transactionId}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {formatCurrency(payment.amount)}
                    </div>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPlanColor(payment.membershipPlan)}`}>
                      {payment.membershipPlan.toUpperCase()}
                    </span>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {payment.planDuration} month(s)
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    <div className="flex items-center space-x-2">
                      <CreditCard className="w-4 h-4 text-gray-400" />
                      <span className="capitalize">{payment.paymentMethod}</span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {new Date(payment.paymentDate).toLocaleDateString()}
                    </div>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(payment.status)}`}>
                      {payment.status.toUpperCase()}
                    </span>
                    {payment.nextBillingDate && (
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Next: {new Date(payment.nextBillingDate).toLocaleDateString()}
                      </div>
                    )}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedPayment(payment);
                        setShowPaymentDetails(true);
                      }}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Details Modal */}
      {showPaymentDetails && selectedPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Payment Details
              </h2>
              <Button
                variant="outline"
                onClick={() => setShowPaymentDetails(false)}
              >
                ✕
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Transaction Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Transaction ID</label>
                    <p className="text-gray-900 dark:text-white font-mono">{selectedPayment.transactionId}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Amount</label>
                    <p className="text-gray-900 dark:text-white text-xl font-bold">{formatCurrency(selectedPayment.amount)}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Payment Method</label>
                    <p className="text-gray-900 dark:text-white capitalize">{selectedPayment.paymentMethod}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</label>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedPayment.status)}`}>
                      {selectedPayment.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  User & Subscription
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">User</label>
                    <p className="text-gray-900 dark:text-white">{selectedPayment.userName}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{selectedPayment.userEmail}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Plan</label>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPlanColor(selectedPayment.membershipPlan)}`}>
                      {selectedPayment.membershipPlan.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Duration</label>
                    <p className="text-gray-900 dark:text-white">{selectedPayment.planDuration} month(s)</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Payment Date</label>
                    <p className="text-gray-900 dark:text-white">{new Date(selectedPayment.paymentDate).toLocaleString()}</p>
                  </div>
                  {selectedPayment.nextBillingDate && (
                    <div>
                      <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Next Billing</label>
                      <p className="text-gray-900 dark:text-white">{new Date(selectedPayment.nextBillingDate).toLocaleString()}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {selectedPayment.status === 'refunded' && (
              <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <h4 className="text-lg font-semibold text-red-800 dark:text-red-300 mb-2">
                  Refund Information
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-red-600 dark:text-red-400">Refund Amount</label>
                    <p className="text-red-800 dark:text-red-300 font-bold">{formatCurrency(selectedPayment.refundAmount || 0)}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-red-600 dark:text-red-400">Refund Date</label>
                    <p className="text-red-800 dark:text-red-300">{selectedPayment.refundDate ? new Date(selectedPayment.refundDate).toLocaleDateString() : 'N/A'}</p>
                  </div>
                </div>
              </div>
            )}
            
            <div className="mt-8 flex justify-end space-x-4">
              <Button variant="outline" onClick={() => setShowPaymentDetails(false)}>
                Close
              </Button>
              {selectedPayment.status === 'completed' && (
                <Button className="btn-primary">
                  Process Refund
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}