
import React, { useState, useEffect } from 'react';
import { Activity, Wifi, Signal, Globe, RefreshCw, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

interface NetworkMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  status: 'good' | 'warning' | 'error';
  icon: React.ReactNode;
  description: string;
}

interface ConnectionTest {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'success' | 'failed';
  result?: string;
  latency?: number;
}

const NetworkHealth: React.FC = () => {
  const [metrics, setMetrics] = useState<NetworkMetric[]>([
    {
      id: '1',
      name: 'Connection Speed',
      value: 85,
      unit: 'Mbps',
      status: 'good',
      icon: <Wifi className="w-5 h-5" />,
      description: 'Download speed'
    },
    {
      id: '2',
      name: 'Signal Strength',
      value: 72,
      unit: '%',
      status: 'good',
      icon: <Signal className="w-5 h-5" />,
      description: 'Network signal quality'
    },
    {
      id: '3',
      name: 'Latency',
      value: 45,
      unit: 'ms',
      status: 'warning',
      icon: <Clock className="w-5 h-5" />,
      description: 'Response time'
    },
    {
      id: '4',
      name: 'Packet Loss',
      value: 2,
      unit: '%',
      status: 'warning',
      icon: <AlertTriangle className="w-5 h-5" />,
      description: 'Data transmission loss'
    }
  ]);

  const [connectionTests, setConnectionTests] = useState<ConnectionTest[]>([
    {
      id: '1',
      name: 'ConnectWave Servers',
      status: 'success',
      result: 'Connected',
      latency: 28
    },
    {
      id: '2',
      name: 'Voice Call Service',
      status: 'success',
      result: 'Optimal',
      latency: 35
    },
    {
      id: '3',
      name: 'Video Call Service',
      status: 'success',
      result: 'Good',
      latency: 42
    },
    {
      id: '4',
      name: 'File Transfer Service',
      status: 'running',
      result: 'Testing...'
    }
  ]);

  const [isRunningDiagnostics, setIsRunningDiagnostics] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const { toast } = useToast();

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time metric updates
      setMetrics(prevMetrics => 
        prevMetrics.map(metric => ({
          ...metric,
          value: Math.max(0, metric.value + (Math.random() - 0.5) * 10)
        }))
      );
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
      case 'success':
        return 'text-green-500';
      case 'warning':
        return 'text-yellow-500';
      case 'error':
      case 'failed':
        return 'text-red-500';
      case 'running':
        return 'text-blue-500';
      default:
        return 'text-gray-500';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'good':
      case 'success':
        return <Badge className="bg-green-100 text-green-800">Good</Badge>;
      case 'warning':
        return <Badge className="bg-yellow-100 text-yellow-800">Warning</Badge>;
      case 'error':
      case 'failed':
        return <Badge className="bg-red-100 text-red-800">Error</Badge>;
      case 'running':
        return <Badge className="bg-blue-100 text-blue-800">Testing</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const runDiagnostics = async () => {
    setIsRunningDiagnostics(true);
    
    // Reset all tests to pending
    setConnectionTests(tests => 
      tests.map(test => ({ ...test, status: 'pending' }))
    );

    // Simulate running each test
    for (let i = 0; i < connectionTests.length; i++) {
      setTimeout(() => {
        setConnectionTests(tests => 
          tests.map((test, index) => {
            if (index === i) {
              return {
                ...test,
                status: 'running'
              };
            }
            return test;
          })
        );

        // Complete the test after a short delay
        setTimeout(() => {
          setConnectionTests(tests => 
            tests.map((test, index) => {
              if (index === i) {
                return {
                  ...test,
                  status: 'success',
                  result: 'Connected',
                  latency: Math.floor(Math.random() * 50) + 20
                };
              }
              return test;
            })
          );
        }, 1000);
      }, i * 1500);
    }

    setTimeout(() => {
      setIsRunningDiagnostics(false);
      toast({
        title: "Diagnostics Complete",
        description: "Network health check completed successfully.",
      });
    }, connectionTests.length * 1500 + 1000);
  };

  const optimizeConnection = () => {
    toast({
      title: "Optimizing Connection",
      description: "Network optimization in progress...",
    });
    
    setTimeout(() => {
      setMetrics(prevMetrics => 
        prevMetrics.map(metric => ({
          ...metric,
          value: metric.name === 'Latency' || metric.name === 'Packet Loss' 
            ? Math.max(0, metric.value * 0.8)
            : Math.min(100, metric.value * 1.1),
          status: 'good'
        }))
      );
      
      toast({
        title: "Optimization Complete",
        description: "Network performance has been improved.",
      });
    }, 3000);
  };

  return (
    <ScrollArea className="h-full">
      <div className="space-y-6">
        {/* Network Status Overview */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Network Health</h3>
                <p className="text-sm text-gray-600">
                  Last updated: {lastUpdate.toLocaleTimeString()}
                </p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button
                onClick={runDiagnostics}
                disabled={isRunningDiagnostics}
                size="sm"
                variant="outline"
              >
                {isRunningDiagnostics ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Running...
                  </>
                ) : (
                  <>
                    <Activity className="w-4 h-4 mr-2" />
                    Run Diagnostics
                  </>
                )}
              </Button>
              <Button
                onClick={optimizeConnection}
                size="sm"
                className="bg-green-500 hover:bg-green-600"
              >
                Optimize
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">Good</div>
              <div className="text-sm text-gray-600">Overall Status</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">4/4</div>
              <div className="text-sm text-gray-600">Services Online</div>
            </div>
          </div>
        </div>

        {/* Network Metrics */}
        <div>
          <h3 className="font-medium text-gray-900 mb-4 flex items-center">
            <Signal className="w-4 h-4 mr-2" />
            Performance Metrics
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {metrics.map((metric) => (
              <div key={metric.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={getStatusColor(metric.status)}>
                      {metric.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{metric.name}</h4>
                      <p className="text-sm text-gray-600">{metric.description}</p>
                    </div>
                  </div>
                  {getStatusBadge(metric.status)}
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900">
                      {Math.round(metric.value)}
                    </span>
                    <span className="text-sm text-gray-600">{metric.unit}</span>
                  </div>
                  <Progress 
                    value={metric.value} 
                    className={`h-2 ${
                      metric.status === 'good' ? 'text-green-500' :
                      metric.status === 'warning' ? 'text-yellow-500' : 'text-red-500'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Connection Tests */}
        <div>
          <h3 className="font-medium text-gray-900 mb-4 flex items-center">
            <Globe className="w-4 h-4 mr-2" />
            Service Connectivity
          </h3>
          
          <div className="space-y-3">
            {connectionTests.map((test) => (
              <div key={test.id} className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={getStatusColor(test.status)}>
                    {test.status === 'running' ? (
                      <RefreshCw className="w-5 h-5 animate-spin" />
                    ) : test.status === 'success' ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : test.status === 'failed' ? (
                      <AlertTriangle className="w-5 h-5" />
                    ) : (
                      <Clock className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{test.name}</h4>
                    <p className="text-sm text-gray-600">{test.result}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  {test.latency && (
                    <span className="text-sm text-gray-500">{test.latency}ms</span>
                  )}
                  {getStatusBadge(test.status)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Network Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-3">Optimization Tips</h4>
          <ul className="text-sm text-gray-600 space-y-2">
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
              Connect to WiFi for better call quality
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
              Close background apps to reduce network usage
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
              Move closer to router for stronger signal
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
              Use 5GHz WiFi band when available
            </li>
          </ul>
        </div>
      </div>
    </ScrollArea>
  );
};

export default NetworkHealth;
