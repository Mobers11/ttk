import React, { useState } from 'react';
import { DollarSign, RefreshCw, Edit, Save } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { SUPPORTED_CURRENCIES } from '../../contexts/CurrencyContext';
import toast from 'react-hot-toast';

const CurrencyManagement: React.FC = () => {
  const [editingRates, setEditingRates] = useState<{ [key: string]: boolean }>({});
  const [rates, setRates] = useState(SUPPORTED_CURRENCIES);

  const handleEditRate = (currencyCode: string) => {
    setEditingRates(prev => ({ ...prev, [currencyCode]: true }));
  };

  const handleSaveRate = (currencyCode: string) => {
    setEditingRates(prev => ({ ...prev, [currencyCode]: false }));
    toast.success(`Exchange rate updated for ${currencyCode}`);
  };

  const handleUpdateAllRates = () => {
    toast.success('Exchange rates updated from external API');
  };

  return (
    <div className="pt-16 md:pl-64">
      <div className="pb-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Currency Management</h1>
          <p className="text-gray-600 mt-1">Manage exchange rates and supported currencies</p>
        </div>
        
        <Button
          variant="primary"
          leftIcon={<RefreshCw size={16} />}
          onClick={handleUpdateAllRates}
        >
          Update All Rates
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Exchange Rates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Currency
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Code
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Symbol
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rate (1 NGN =)
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {Object.entries(rates).map(([code, currency]) => (
                  <tr key={code}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700">
                          <DollarSign size={16} />
                        </div>
                        <span className="ml-2 text-sm font-medium text-gray-900">
                          {currency.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {code}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {currency.symbol}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingRates[code] ? (
                        <Input
                          type="number"
                          value={currency.rate}
                          onChange={(e) => {
                            setRates(prev => ({
                              ...prev,
                              [code]: {
                                ...prev[code],
                                rate: parseFloat(e.target.value)
                              }
                            }));
                          }}
                          className="w-32"
                        />
                      ) : (
                        <span className="text-sm text-gray-900">{currency.rate}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      {editingRates[code] ? (
                        <Button
                          variant="success"
                          size="sm"
                          leftIcon={<Save size={14} />}
                          onClick={() => handleSaveRate(code)}
                        >
                          Save
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          leftIcon={<Edit size={14} />}
                          onClick={() => handleEditRate(code)}
                        >
                          Edit
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CurrencyManagement;