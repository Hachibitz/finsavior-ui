import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CardTransaction, Category, CreditCard, UserProfile, Transaction, Bill } from '../types';
import { Plus, CreditCard as CardIcon, Calendar, ArrowRight, UploadCloud, ChevronRight, X, Check, FileText, Mic, Settings, Edit2, Trash2, MoreVertical, Repeat } from 'lucide-react';
import ConfirmationModal from './ConfirmationModal';
import ImportDocButton from './ImportDocButton';
import { useToast } from '../contexts/ToastContext';
import TransactionForm from './TransactionForm';
import { billService } from '../services/billService';
import { formatCurrency, formatPurchaseDate } from '../i18n/localeFormat';
import { getCategoryLabel } from '../utils/categoryLabel';

interface CardsViewProps {
  transactions: CardTransaction[];
  bills?: Bill[];
  cards: CreditCard[];
  initialCardId?: string;
  categories: Category[];
  onAddCard: (card: Omit<CreditCard, 'id'>) => void;
  onEditCard: (card: CreditCard) => void;
  onDeleteCard: (id: string) => void;
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  onEditTransaction: (transaction: Transaction) => void;
  onDeleteTransaction: (id: string, deleteAll?: boolean) => void;
  onImportInvoice: (file: File) => void;
  onRefresh: () => void;
  onRefreshCoins: () => void;
  onNavigateToPlans: () => void;
  onCreateCategory?: (category: Omit<Category, 'id'>) => Promise<Category | void>;
  onOpenRecurring?: () => void;
  profile: UserProfile | null;
  selectedMonth: string;
}

const CardsView: React.FC<CardsViewProps> = ({ 
  transactions: initialTransactions, 
  bills = [],
  cards,
  initialCardId,
  categories, 
  onAddCard, onEditCard, onDeleteCard,
  onAddTransaction, onEditTransaction, onDeleteTransaction,
  onImportInvoice, onRefresh, onRefreshCoins, onNavigateToPlans, onCreateCategory, onOpenRecurring, profile,
  selectedMonth
}) => {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const [selectedCardId, setActiveCardId] = useState<string>(initialCardId || '');
  const [localTransactions, setLocalTransactions] = useState<CardTransaction[]>([]);
  const [isLoadingTransactions, setIsLoadingTransactions] = useState(false);
  const [isAddCardOpen, setIsAddCardOpen] = useState(false);
  const [isEditCardOpen, setIsEditCardOpen] = useState(false);
  const [isDeleteCardConfirmOpen, setIsDeleteCardConfirmOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [isEditExpenseModalOpen, setIsEditExpenseModalOpen] = useState(false);
  const [isDeleteExpenseConfirmOpen, setIsDeleteExpenseConfirmOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<CardTransaction | null>(null);
  const [isBannerClosed, setIsBannerClosed] = useState(() => {
    const closedAt = sessionStorage.getItem('cards_banner_closed_at');
    if (!closedAt) return false;
    const tenMinutes = 10 * 60 * 1000;
    return (Date.now() - parseInt(closedAt, 10)) < tenMinutes;
  });

  const handleCloseBanner = () => {
    setIsBannerClosed(true);
    sessionStorage.setItem('cards_banner_closed_at', Date.now().toString());
  };
  
  // New Card State
  const [newCardName, setNewCardName] = useState('');
  const [newCardColor, setNewCardColor] = useState('from-slate-800 to-slate-900');

  const activeCard = cards.find(c => c.id === selectedCardId) || cards[0];
  const activeCardId = activeCard?.id || '';

  useEffect(() => {
    let active = true;
    const fetchCardExpenses = async () => {
      if (!activeCardId) {
        setLocalTransactions([]);
        setIsLoadingTransactions(false);
        return;
      }
      setIsLoadingTransactions(true);
      try {
        const expenses = await billService.getCardExpenses(selectedMonth, activeCardId);
        const allPayments = await billService.getPaymentCardBills(selectedMonth);
        
        // Filter payments for this specific card
        const cardPayments = allPayments.filter(p => 
          p.cardId === activeCardId || 
          (activeCard && p.description.toLowerCase().includes(activeCard.name.toLowerCase()))
        );

        // Combine and sort by date descending
        const combined = [...expenses, ...cardPayments].sort((a, b) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        );

        if (active) setLocalTransactions(combined);
      } catch (error) {
        console.error('Error fetching card expenses:', error);
        // Fallback to filtered initial transactions if API fails
        const filtered = initialTransactions.filter(t => 
          t.cardId === activeCardId || 
          (!t.cardId && t.paymentType === activeCardId)
        );
        if (active) setLocalTransactions(filtered);
      } finally {
        if (active) setIsLoadingTransactions(false);
      }
    };

    fetchCardExpenses();
    return () => { active = false; };
  }, [activeCardId, selectedMonth, initialTransactions, bills]);

  const activeTransactions = localTransactions;
  const total = activeTransactions
    .filter(t => t.billType !== 'PAYMENT')
    .reduce((acc, t) => acc + t.amount, 0);
  const totalPaid = activeTransactions
    .filter(t => t.billType === 'PAYMENT')
    .reduce((acc, t) => acc + t.amount, 0);
  const remainingBalance = total - totalPaid;

  const handleAddCardClick = () => {
    if (cards.length >= 25) {
      showToast(t('cards.maxCards'), 'info');
      return;
    }
    setIsAddCardOpen(true);
  };

  const handleAddCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardName) return;
    
    onAddCard({
        name: newCardName,
        color: newCardColor,
        limit: 0,
        dueDateStr: '10'
    });
    setIsAddCardOpen(false);
    setNewCardName('');
  };

  const handleEditCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCard || !newCardName) return;
    
    onEditCard({
        ...activeCard,
        name: newCardName,
        color: newCardColor
    });
    setIsEditCardOpen(false);
  };

  const handleDeleteCardConfirm = () => {
    if (activeCard) {
      onDeleteCard(activeCard.id);
      setIsDeleteCardConfirmOpen(false);
      setActiveCardId(cards.find(c => c.id !== activeCard.id)?.id || '');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Upsell Banner for Free Users */}
      {(!profile?.plan || profile.plan.planId === 'FREE' || profile.plan.planDs === 'FREE') && !isBannerClosed && (
        <div className="bg-gradient-to-br from-indigo-600/20 to-primary/20 border border-indigo-500/30 p-6 rounded-3xl flex items-center justify-between gap-4 relative overflow-hidden group">
          <button 
            onClick={handleCloseBanner}
            className="absolute top-3 right-3 p-1 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all z-20"
          >
            <X size={14} />
          </button>
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30 shrink-0">
              <CardIcon size={24} />
            </div>
            <div>
              <h4 className="font-bold text-white">{t('cards.voiceBannerTitle')}</h4>
              <p className="text-slate-400 text-xs">{t('cards.voiceBannerDesc')}</p>
            </div>
          </div>
          <button 
            onClick={onNavigateToPlans}
            className="px-4 py-2 bg-white text-slate-900 font-bold rounded-xl text-xs hover:scale-105 transition-all relative z-10 whitespace-nowrap"
          >
            {t('cards.voiceBannerCTA')}
          </button>
        </div>
      )}
      
      {/* Card Selector / Header */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
         {cards.map(card => (
             <button 
                key={card.id}
                onClick={() => setActiveCardId(card.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full border transition-all text-sm font-medium whitespace-nowrap ${activeCardId === card.id ? 'bg-white text-black border-white' : 'bg-surface border-slate-700 text-slate-400 hover:text-white'}`}
             >
                {card.name}
             </button>
         ))}
         <button 
            onClick={handleAddCardClick}
            className="flex-shrink-0 w-8 h-8 rounded-full border border-dashed border-slate-600 flex items-center justify-center text-slate-400 hover:text-white hover:border-white transition-colors"
         >
            <Plus size={16} />
         </button>
      </div>

      {/* 3D Card Visual */}
      {activeCard ? (
        <div className="relative h-56 w-full max-w-sm mx-auto perspective-1000 group cursor-pointer transition-transform">
            <div className={`absolute inset-0 bg-gradient-to-bl ${activeCard.color} rounded-3xl transform translate-y-2 translate-x-2 opacity-30 blur-md`}></div>
            <div className={`relative h-full w-full rounded-3xl bg-gradient-to-br ${activeCard.color} p-6 shadow-2xl flex flex-col justify-between border border-white/20 overflow-hidden`}>
            {/* Decorative Circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-10 -left-10 w-32 h-32 bg-black/20 rounded-full blur-xl"></div>
            
            <div className="flex justify-between items-start z-10">
                <CardIcon className="text-white/80" size={32} />
                <div className="flex items-center gap-3">
                  <span className="font-mono text-white/90 tracking-widest text-lg">**** {activeCard.last4Digits || '0000'}</span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setNewCardName(activeCard.name);
                      setNewCardColor(activeCard.color);
                      setIsEditCardOpen(true);
                    }}
                    className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
                  >
                    <Settings size={16} />
                  </button>
                </div>
            </div>
            
            <div className="z-10">
                <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-1">{t('cards.currentInvoice')}</p>
                <div className="flex flex-col">
                    <h2 className="text-3xl font-bold text-white tracking-tight">{formatCurrency(remainingBalance)}</h2>
                    {totalPaid > 0 && (
                        <p className="text-emerald-300 text-[10px] font-bold uppercase mt-1">
                            {t('cards.paid')}: {formatCurrency(totalPaid)}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex justify-between items-end z-10">
                <div>
                <p className="text-xs text-white/70 uppercase">{t('cards.title')}</p>
                <p className="text-sm font-medium text-white tracking-wide truncate max-w-[150px]">{activeCard.name}</p>
                </div>
                <div className="flex flex-col items-end">
                <p className="text-xs text-white/70 uppercase">{t('cards.dueDate')}</p>
                <div className="flex items-center gap-1 text-white font-medium">
                    <Calendar size={12} />
                    <span>{activeCard.dueDateStr}</span>
                </div>
                </div>
            </div>
            </div>
        </div>
      ) : (
          <div onClick={handleAddCardClick} className="h-56 w-full max-w-sm mx-auto border-2 border-dashed border-slate-700 rounded-3xl flex flex-col items-center justify-center text-slate-500 hover:text-white hover:border-primary hover:bg-slate-800/50 cursor-pointer transition-all">
              <Plus size={48} />
              <p className="font-bold mt-2">{t('cards.addCard')}</p>
          </div>
      )}

      {/* Actions */}
      <div className="grid grid-cols-3 gap-3">
         <button 
            className="bg-surface border border-slate-700 hover:bg-slate-800 text-white py-4 rounded-2xl font-medium transition-all shadow-lg flex flex-col items-center justify-center gap-2 group"
            onClick={() => {
              if (!activeCard) {
                showToast(t('cards.selectCardToPay'), 'info');
                return;
              }
              setIsPaymentModalOpen(true);
            }}
         >
            <span className="text-emerald-400 group-hover:scale-110 transition-transform"><Check size={24} /></span>
            <span className="text-xs font-bold">{t('cards.payInvoice')}</span>
         </button>

         <button 
            className="bg-surface border border-slate-700 hover:bg-slate-800 text-white py-4 rounded-2xl font-medium transition-all shadow-lg flex flex-col items-center justify-center gap-2 group"
            onClick={() => setIsExpenseModalOpen(true)}
         >
            <span className="text-rose-400 group-hover:scale-110 transition-transform"><Plus size={24} /></span>
            <span className="text-xs font-bold">{t('cards.newExpense')}</span>
         </button>

         <ImportDocButton 
            docType="CREDIT_CARD" 
            tableType="CARD" 
            onSaved={onRefresh}
            onRefreshCoins={onRefreshCoins}
            onNavigateToPlans={onNavigateToPlans}
            cardId={activeCard?.id}
            targetDate={selectedMonth}
            className="bg-surface border border-slate-700 hover:bg-slate-800 text-white py-4 rounded-2xl font-medium transition-all shadow-lg flex flex-col items-center justify-center gap-2 group"
         >
            <span className="text-blue-400 group-hover:scale-110 transition-transform"><UploadCloud size={24} /></span>
            <span className="text-xs font-bold">{t('cards.import')}</span>
         </ImportDocButton>
      </div>

      {/* Transaction Timeline */}
      <div className="glass-card rounded-3xl p-6 min-h-[400px] relative">
        {isLoadingTransactions && (
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm z-10 flex items-center justify-center rounded-3xl">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="text-xs font-bold text-white uppercase tracking-widest">{t('cards.updating')}</p>
            </div>
          </div>
        )}
        <div className="flex items-center justify-between gap-2 mb-6">
          <h3 className="font-bold text-white text-lg">{t('cards.recentEntries')}</h3>
          <div className="flex items-center gap-2">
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
            <button
              type="button"
              onClick={() => setIsExpenseModalOpen(true)}
              className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all"
            >
              <Plus size={18} />
            </button>
          </div>
        </div>

        <div className="relative border-l border-slate-700 ml-3 space-y-6">
          {activeTransactions.length > 0 ? activeTransactions.map((tx) => {
            const category = categories.find(c => c.id === tx.category);
            return (
              <div key={tx.id} className="relative pl-8 group">
                {/* Timeline Dot */}
                <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-slate-600 border border-slate-900 group-hover:bg-primary group-hover:scale-125 transition-all"></div>
                
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-200 text-sm group-hover:text-primary transition-colors">{tx.description}</h4>
                    {formatPurchaseDate(tx.purchaseDate) && (
                      <p className="text-xs text-slate-500 mt-1">{formatPurchaseDate(tx.purchaseDate)}</p>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                       <span className="text-[10px] text-slate-400 uppercase tracking-wide px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700">
                          {tx.billType === 'PAYMENT' ? t('cards.payment') : getCategoryLabel(category || tx.category || 'others', t)}
                       </span>
                       {tx.billType === 'PAYMENT' && (
                         <span className="text-[10px] text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">
                           {t('cards.paymentDone')}
                         </span>
                       )}
                       {tx.installments && (
                         <span className="text-[10px] text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded-full">
                           {tx.installments.current}/{tx.installments.total}
                         </span>
                       )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`font-bold text-sm ${tx.billType === 'PAYMENT' ? 'text-emerald-400' : 'text-white'}`}>
                      {tx.billType === 'PAYMENT' ? '-' : ''}{formatCurrency(tx.amount)}
                    </span>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => {
                          setSelectedTransaction(tx);
                          setIsEditExpenseModalOpen(true);
                        }}
                        className="p-1 text-slate-400 hover:text-white transition-colors"
                      >
                        <Edit2 size={12} />
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedTransaction(tx);
                          setIsDeleteExpenseConfirmOpen(true);
                        }}
                        className="p-1 text-slate-400 hover:text-rose-400 transition-colors"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          }) : (
              <p className="text-slate-500 text-sm pl-8">{t('cards.noEntries')}</p>
          )}
        </div>
      </div>

      {/* Modals */}
      <TransactionForm 
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onSubmit={onAddTransaction}
        categories={categories}
        mode="PAYMENT_CARD"
        initialTitle={activeCard?.name}
        initialAmount={remainingBalance}
        forcedType="expense"
        initialCardId={activeCardId}
        selectedMonth={selectedMonth}
      />

      <TransactionForm 
        isOpen={isExpenseModalOpen}
        onClose={() => setIsExpenseModalOpen(false)}
        onSubmit={onAddTransaction}
        categories={categories}
        cards={cards}
        mode="CREDIT_CARD"
        forcedType="expense"
        initialCardId={activeCardId}
        selectedMonth={selectedMonth}
        onCreateCategory={onCreateCategory}
      />

      <TransactionForm 
        isOpen={isEditExpenseModalOpen}
        onClose={() => {
          setIsEditExpenseModalOpen(false);
          setSelectedTransaction(null);
        }}
        onSubmit={(data) => {
          if (selectedTransaction) {
            onEditTransaction({ ...data, id: selectedTransaction.id } as Transaction);
          }
          setIsEditExpenseModalOpen(false);
          setSelectedTransaction(null);
        }}
        categories={categories}
        cards={cards}
        mode="CREDIT_CARD"
        forcedType="expense"
        selectedMonth={selectedMonth}
        onCreateCategory={onCreateCategory}
        initialData={selectedTransaction ? {
          description: selectedTransaction.description,
          amount: selectedTransaction.amount,
          date: selectedTransaction.date,
          purchaseDate: selectedTransaction.purchaseDate,
          category: selectedTransaction.category,
          cardId: selectedTransaction.cardId,
          isRecurrent: selectedTransaction.isRecurrent,
          isInstallment: !!selectedTransaction.installments && selectedTransaction.installments.total > 1,
          installmentCount: selectedTransaction.installments?.total,
          currentInstallment: selectedTransaction.installments?.current,
          isPaid: true,
          type: 'expense'
        } : undefined}
      />

      <ConfirmationModal 
        isOpen={isDeleteExpenseConfirmOpen}
        onClose={() => {
          setIsDeleteExpenseConfirmOpen(false);
          setSelectedTransaction(null);
        }}
        onConfirm={(deleteAll) => {
          if (selectedTransaction) {
            onDeleteTransaction(selectedTransaction.id, deleteAll);
          }
          setIsDeleteExpenseConfirmOpen(false);
          setSelectedTransaction(null);
        }}
        title={t('cards.deleteTransaction')}
        message={
          selectedTransaction?.installments && selectedTransaction.installments.total > 1
            ? t('cards.deleteTransactionInstallments')
            : (selectedTransaction?.isRecurrent || selectedTransaction?.fixedBillId)
              ? t('debits.deleteRecurrent')
              : t('cards.deleteTransactionMsg')
        }
        showCheckbox={(!!selectedTransaction?.installments && selectedTransaction.installments.total > 1) || !!selectedTransaction?.isRecurrent || !!selectedTransaction?.fixedBillId}
        checkboxLabel={
          selectedTransaction?.installments && selectedTransaction.installments.total > 1
            ? t('confirm.deleteAllInstallments')
            : t('debits.deleteAllMonths')
        }
      />

      <ConfirmationModal 
        isOpen={isDeleteCardConfirmOpen}
        onClose={() => setIsDeleteCardConfirmOpen(false)}
        onConfirm={() => handleDeleteCardConfirm()}
        title={t('cards.deleteCard')}
        message={t('cards.deleteCardMsg', { name: activeCard?.name })}
      />

      {/* Add Card Modal */}
      {isAddCardOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
           <div className="bg-surface w-full max-w-sm rounded-3xl border border-slate-700 shadow-2xl p-6 animate-scale-in">
               <div className="flex justify-between items-center mb-6">
                   <h3 className="text-xl font-bold text-white">{t('cards.addCardTitle')}</h3>
                   <button onClick={() => setIsAddCardOpen(false)} className="text-slate-400 hover:text-white"><X /></button>
               </div>
               <form onSubmit={handleAddCardSubmit} className="space-y-4">
                    <div>
                        <label className="text-xs text-slate-400 uppercase font-bold">{t('cards.cardName')}</label>
                        <input 
                           type="text" 
                           placeholder={t('cards.cardNamePlaceholder')} 
                           className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white mt-1 focus:border-primary outline-none"
                           value={newCardName}
                           onChange={(e) => setNewCardName(e.target.value)}
                           required
                        />
                    </div>
                    <div>
                        <label className="text-xs text-slate-400 uppercase font-bold">{t('cards.cardStyle')}</label>
                        <div className="grid grid-cols-4 gap-2 mt-2">
                            {[
                                'from-slate-800 to-slate-900',
                                'from-indigo-600 to-blue-700',
                                'from-rose-600 to-pink-700',
                                'from-emerald-600 to-teal-700',
                                'from-amber-500 to-orange-600',
                                'from-violet-600 to-purple-700',
                                'from-cyan-500 to-blue-500'
                            ].map((color) => (
                                <button
                                    key={color}
                                    type="button"
                                    onClick={() => setNewCardColor(color)}
                                    className={`h-10 rounded-lg bg-gradient-to-br ${color} border-2 transition-all ${newCardColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}
                                />
                            ))}
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl mt-4 transition-colors">
                        {t('cards.saveCard')}
                    </button>
                </form>
           </div>
        </div>
      )}

      {/* Edit Card Modal */}
      {isEditCardOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
           <div className="bg-surface w-full max-w-sm rounded-3xl border border-slate-700 shadow-2xl p-6 animate-scale-in">
               <div className="flex justify-between items-center mb-6">
                   <h3 className="text-xl font-bold text-white">{t('cards.editCardTitle')}</h3>
                   <button onClick={() => setIsEditCardOpen(false)} className="text-slate-400 hover:text-white"><X /></button>
               </div>
               <form onSubmit={handleEditCardSubmit} className="space-y-4">
                    <div>
                        <label className="text-xs text-slate-400 uppercase font-bold">{t('cards.cardName')}</label>
                        <input 
                           type="text" 
                           placeholder={t('cards.cardNamePlaceholder')} 
                           className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white mt-1 focus:border-primary outline-none"
                           value={newCardName}
                           onChange={(e) => setNewCardName(e.target.value)}
                           required
                        />
                    </div>
                    <div>
                        <label className="text-xs text-slate-400 uppercase font-bold">{t('cards.cardStyle')}</label>
                        <div className="grid grid-cols-4 gap-2 mt-2">
                            {[
                                'from-slate-800 to-slate-900',
                                'from-indigo-600 to-blue-700',
                                'from-rose-600 to-pink-700',
                                'from-emerald-600 to-teal-700',
                                'from-amber-500 to-orange-600',
                                'from-violet-600 to-purple-700',
                                'from-cyan-500 to-blue-500'
                            ].map((color) => (
                                <button
                                    key={color}
                                    type="button"
                                    onClick={() => setNewCardColor(color)}
                                    className={`h-10 rounded-lg bg-gradient-to-br ${color} border-2 transition-all ${newCardColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <button 
                        type="button" 
                        onClick={() => {
                          setIsEditCardOpen(false);
                          setIsDeleteCardConfirmOpen(true);
                        }}
                        className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                      >
                        <Trash2 size={18} />
                        {t('common.delete')}
                      </button>
                      <button type="submit" className="bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl transition-colors">
                          {t('common.save')}
                      </button>
                    </div>
                </form>
           </div>
        </div>
      )}

    </div>
  );
};

export default CardsView;
