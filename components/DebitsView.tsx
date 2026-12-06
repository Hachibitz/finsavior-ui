import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Bill, CardTransaction, Category, CreditCard } from '../types';
import { getCategoryIcon } from '../constants';
import { formatCurrency, formatPurchaseDate } from '../i18n/localeFormat';
import { translateApiError } from '../utils/apiError';
import { Plus, CheckCircle2, Circle, Edit2, Trash2, Loader2, Repeat, CreditCard as CardIcon, ChevronRight } from 'lucide-react';
import ConfirmationModal from './ConfirmationModal';
import ImportDocButton from './ImportDocButton';
import { useToast } from '../contexts/ToastContext';

interface DebitsViewProps {
  bills: Bill[];
  cardTransactions: CardTransaction[];
  cardTransactionsError: boolean;
  onRetryCardTransactions: () => void;
  cards: CreditCard[];
  onOpenCard: (cardId?: string) => void;
  onAdd: () => void;
  onDelete: (id: string, deleteAll?: boolean) => void;
  onEdit: (bill: Bill) => Promise<Bill>;
  onEditClick?: (bill: Bill) => void;
  categories: Category[];
  onRefresh: () => void;
  onRefreshCoins: () => void;
  onNavigateToPlans: () => void;
  onOpenRecurring?: () => void;
}

const DebitsView: React.FC<DebitsViewProps> = ({ bills, cardTransactions, cardTransactionsError, onRetryCardTransactions, cards, onOpenCard, onAdd, onDelete, onEdit, onEditClick, categories, onRefresh, onRefreshCoins, onNavigateToPlans, onOpenRecurring }) => {
  const { t } = useTranslation();
  const [billToDelete, setBillToDelete] = useState<Bill | null>(null);
  const [updatingBillId, setUpdatingBillId] = useState<string | null>(null);
  const { showToast } = useToast();

  const handleEditClick = (bill: Bill) => {
    if (onEditClick) {
      onEditClick(bill);
    } else {
      onAdd();
    }
  };

  const togglePaid = async (bill: Bill) => {
    setUpdatingBillId(bill.id);
    try {
      await onEdit({ ...bill, isPaid: !bill.isPaid });
    } catch (e: any) {
      console.error('Error updating bill:', e);
      showToast(translateApiError(e, t('debits.updateError')), 'error');
    } finally {
      setUpdatingBillId(null);
    }
  };

  const total = bills.reduce((acc, bill) => acc + bill.amount, 0);
  const paid = bills.filter(b => b.isPaid).reduce((acc, bill) => acc + bill.amount, 0);
  const progress = total > 0 ? (paid / total) * 100 : 0;

  const deleteMessage = billToDelete?.installments && billToDelete.installments.total > 1
    ? t('debits.deleteInstallments')
    : (billToDelete?.isRecurrent || billToDelete?.fixedBillId)
      ? t('debits.deleteRecurrent')
      : t('debits.deleteConfirm');

  const deleteCheckboxLabel = billToDelete?.installments && billToDelete.installments.total > 1
    ? t('debits.deleteAllInstallments')
    : t('debits.deleteAllMonths');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-card p-6 rounded-3xl flex justify-between items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-transparent pointer-events-none" />
        <div>
           <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{t('debits.totalToPay')}</p>
           <h1 className="text-3xl font-extrabold text-white">{formatCurrency(total)}</h1>
        </div>
        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-rose-500 to-orange-600 flex items-center justify-center shadow-lg shadow-rose-500/20">
           <span className="text-xl font-bold text-white">{bills.length}</span>
        </div>
      </div>

      <div className="bg-surface rounded-2xl p-4 border border-slate-700/50">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-slate-400">{t('debits.monthlyProgress')}</span>
          <span className="text-white font-bold">{t('debits.percentPaid', { percent: Math.round(progress) })}</span>
        </div>
        <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-2">
         <h2 className="text-lg font-bold text-white">{t('debits.monthBills')}</h2>
         <div className="flex flex-wrap items-center gap-3">
            {onOpenRecurring && (
              <button
                type="button"
                onClick={onOpenRecurring}
                className="flex items-center gap-1.5 text-xs font-semibold text-blue-300 bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/25 px-3 py-1.5 rounded-xl transition-colors"
              >
                <Repeat size={14} />
                Fixas & Parceladas
              </button>
            )}
            <ImportDocButton 
              docType="BANK_STATEMENT" 
              tableType="MAIN" 
              onSaved={onRefresh} 
              onRefreshCoins={onRefreshCoins}
              onNavigateToPlans={onNavigateToPlans}
            />
            <button onClick={onAdd} className="flex items-center gap-1 text-sm text-primary font-medium hover:text-white transition-colors">
               <Plus size={16} /> {t('debits.newBill')}
            </button>
         </div>
      </div>

      <div className="space-y-3">
        {bills.map((bill) => {
          const category = categories.find(c => c.id === bill.category) || categories[0];
          return (
            <div 
              key={bill.id} 
              className={`relative bg-surface border ${bill.isPaid ? 'border-emerald-900/30 bg-emerald-950/10' : 'border-slate-700/50 hover:border-slate-600'} p-4 rounded-2xl flex items-center gap-4 transition-all group overflow-hidden`}
            >
              {bill.isPaid && <div className="absolute inset-0 bg-emerald-500/5 pointer-events-none" />}
              
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${bill.isPaid ? 'bg-emerald-500/20 text-emerald-500' : 'bg-slate-800 text-slate-400'}`} style={{ backgroundColor: !bill.isPaid ? `${category?.color}20` : undefined, color: !bill.isPaid ? category?.color : undefined }}>
                {getCategoryIcon(category?.icon || 'coffee', 20)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                   <h3 className={`font-semibold text-base truncate ${bill.isPaid ? 'text-emerald-100 line-through decoration-emerald-500/50' : 'text-white'}`}>
                     {bill.description}
                   </h3>
                   <span className={`font-bold text-sm ${bill.isPaid ? 'text-emerald-400' : 'text-slate-200'}`}>
                     {formatCurrency(bill.amount)}
                   </span>
                </div>
                <div className="flex justify-between items-center mt-1">
                   <span className="text-xs text-slate-500 uppercase font-medium">{category?.name || 'Unknown'}</span>
                   {formatPurchaseDate(bill.purchaseDate) && (
                     <span className="text-xs text-slate-500 font-medium tabular-nums">
                       {formatPurchaseDate(bill.purchaseDate)}
                     </span>
                   )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                  <div className="flex gap-1 mr-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                        onClick={() => handleEditClick(bill)}
                        className="p-2 text-slate-400 hover:text-primary hover:bg-slate-800 rounded-lg transition-colors"
                        title={t('debits.edit')}
                    >
                        <Edit2 size={16} />
                    </button>
                    <button 
                        onClick={() => setBillToDelete(bill)}
                        className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
                        title={t('debits.deleteBill')}
                    >
                        <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="relative cursor-pointer shrink-0" onClick={() => togglePaid(bill)}>
                    {updatingBillId === bill.id ? (
                      <Loader2 className="animate-spin text-slate-400" size={24} />
                    ) : bill.isPaid ? (
                      <CheckCircle2 className="text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" size={28} />
                    ) : (
                      <Circle className="text-slate-600 group-hover:text-slate-400 transition-colors" size={28} />
                    )}
                  </div>
              </div>
            </div>
          )
        })}
      </div>

      {cardTransactionsError && (
        <div role="alert" className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
          {t('cardBillPreview.loadError')}{' '}
          <button type="button" onClick={onRetryCardTransactions} className="font-semibold underline">{t('cardBillPreview.retry')}</button>
        </div>
      )}
      {!cardTransactionsError && cardTransactions.length > 0 && (
        <section className="space-y-3">
          <div className="px-2">
            <h2 className="text-lg font-bold text-white">{t('cardBillPreview.title')}</h2>
            <p className="text-sm text-slate-400">{t('cardBillPreview.description')}</p>
          </div>
          {cardTransactions.map(transaction => {
            const card = cards.find(item => item.id === transaction.cardId);
            return (
              <button
                type="button"
                key={transaction.id}
                disabled={!card}
                onClick={() => card && onOpenCard(card.id)}
                className="w-full bg-surface border border-slate-700/50 enabled:hover:border-slate-500 p-4 rounded-2xl flex items-center gap-4 text-left transition-colors"
              >
                <span className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-300 flex items-center justify-center shrink-0"><CardIcon size={20} /></span>
                <span className="flex-1 min-w-0">
                  <span className="block font-semibold text-white truncate">{transaction.description}</span>
                  <span className="block text-xs text-slate-400">{card?.name || t('cardBillPreview.unknownCard')}</span>
                </span>
                <span className="font-bold text-sm text-slate-200">{formatCurrency(transaction.amount)}</span>
                {card && <ChevronRight className="text-slate-400 shrink-0" size={18} />}
              </button>
            );
          })}
        </section>
      )}

      <ConfirmationModal 
        isOpen={!!billToDelete}
        onClose={() => setBillToDelete(null)}
        onConfirm={(deleteAll) => billToDelete && onDelete(billToDelete.id, deleteAll)}
        title={t('debits.deleteBillTitle')}
        message={deleteMessage}
        showCheckbox={(!!billToDelete?.installments && billToDelete.installments.total > 1) || !!billToDelete?.isRecurrent || !!billToDelete?.fixedBillId}
        checkboxLabel={deleteCheckboxLabel}
      />
    </div>
  );
};

export default DebitsView;
