import { useState, useEffect } from 'react';
import './App.css';

interface Shortcut {
  id: string;
  keys: string[];
  description: string;
  category: string;
  application: string;
}

const SHORTCUTS_DATA: Shortcut[] = [
  // VS Code
  { id: '1', keys: ['Ctrl', 'Shift', 'P'], description: '命令面板', category: 'VS Code', application: 'VS Code' },
  { id: '2', keys: ['Ctrl', 'P'], description: '快速打开文件', category: 'VS Code', application: 'VS Code' },
  { id: '3', keys: ['Ctrl', '`'], description: '打开/关闭终端', category: 'VS Code', application: 'VS Code' },
  { id: '4', keys: ['Ctrl', '/'], description: '注释/取消注释', category: 'VS Code', application: 'VS Code' },
  { id: '5', keys: ['Ctrl', 'D'], description: '选中下一个相同内容', category: 'VS Code', application: 'VS Code' },
  { id: '6', keys: ['Ctrl', 'Shift', 'L'], description: '选中所有相同内容', category: 'VS Code', application: 'VS Code' },
  { id: '7', keys: ['Alt', '↑'], description: '向上移动行', category: 'VS Code', application: 'VS Code' },
  { id: '8', keys: ['Alt', '↓'], description: '向下移动行', category: 'VS Code', application: 'VS Code' },
  { id: '9', keys: ['Ctrl', 'Shift', 'K'], description: '删除当前行', category: 'VS Code', application: 'VS Code' },
  { id: '10', keys: ['Ctrl', 'B'], description: '切换侧边栏', category: 'VS Code', application: 'VS Code' },
  
  // Windows
  { id: '11', keys: ['Win', 'D'], description: '显示桌面', category: 'Windows', application: 'Windows' },
  { id: '12', keys: ['Win', 'E'], description: '打开文件资源管理器', category: 'Windows', application: 'Windows' },
  { id: '13', keys: ['Win', 'R'], description: '运行对话框', category: 'Windows', application: 'Windows' },
  { id: '14', keys: ['Win', 'L'], description: '锁定电脑', category: 'Windows', application: 'Windows' },
  { id: '15', keys: ['Win', 'Tab'], description: '任务视图', category: 'Windows', application: 'Windows' },
  { id: '16', keys: ['Alt', 'Tab'], description: '切换窗口', category: 'Windows', application: 'Windows' },
  { id: '17', keys: ['Win', '↑'], description: '最大化窗口', category: 'Windows', application: 'Windows' },
  { id: '18', keys: ['Win', '↓'], description: '最小化窗口', category: 'Windows', application: 'Windows' },
  { id: '19', keys: ['Win', 'Shift', 'S'], description: '截图工具', category: 'Windows', application: 'Windows' },
  { id: '20', keys: ['Ctrl', 'Shift', 'Esc'], description: '打开任务管理器', category: 'Windows', application: 'Windows' },
  
  // Chrome
  { id: '21', keys: ['Ctrl', 'T'], description: '新建标签页', category: 'Chrome', application: 'Chrome' },
  { id: '22', keys: ['Ctrl', 'W'], description: '关闭标签页', category: 'Chrome', application: 'Chrome' },
  { id: '23', keys: ['Ctrl', 'Shift', 'T'], description: '恢复关闭的标签页', category: 'Chrome', application: 'Chrome' },
  { id: '24', keys: ['Ctrl', 'Tab'], description: '切换到下一个标签页', category: 'Chrome', application: 'Chrome' },
  { id: '25', keys: ['Ctrl', 'L'], description: '选中地址栏', category: 'Chrome', application: 'Chrome' },
  { id: '26', keys: ['Ctrl', 'D'], description: '添加书签', category: 'Chrome', application: 'Chrome' },
  { id: '27', keys: ['Ctrl', 'H'], description: '打开历史记录', category: 'Chrome', application: 'Chrome' },
  { id: '28', keys: ['Ctrl', 'J'], description: '打开下载页面', category: 'Chrome', application: 'Chrome' },
  { id: '29', keys: ['F12'], description: '打开开发者工具', category: 'Chrome', application: 'Chrome' },
  { id: '30', keys: ['Ctrl', 'Shift', 'N'], description: '新建无痕窗口', category: 'Chrome', application: 'Chrome' },
  
  // 通用编辑
  { id: '31', keys: ['Ctrl', 'C'], description: '复制', category: '通用', application: '通用' },
  { id: '32', keys: ['Ctrl', 'V'], description: '粘贴', category: '通用', application: '通用' },
  { id: '33', keys: ['Ctrl', 'X'], description: '剪切', category: '通用', application: '通用' },
  { id: '34', keys: ['Ctrl', 'Z'], description: '撤销', category: '通用', application: '通用' },
  { id: '35', keys: ['Ctrl', 'Y'], description: '重做', category: '通用', application: '通用' },
  { id: '36', keys: ['Ctrl', 'A'], description: '全选', category: '通用', application: '通用' },
  { id: '37', keys: ['Ctrl', 'F'], description: '查找', category: '通用', application: '通用' },
  { id: '38', keys: ['Ctrl', 'S'], description: '保存', category: '通用', application: '通用' },
  { id: '39', keys: ['Ctrl', 'N'], description: '新建', category: '通用', application: '通用' },
  { id: '40', keys: ['Ctrl', 'O'], description: '打开', category: '通用', application: '通用' },
];

const CATEGORIES = ['全部', 'VS Code', 'Windows', 'Chrome', '通用'];

function App() {
  const [shortcuts] = useState<Shortcut[]>(SHORTCUTS_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [matchedShortcut, setMatchedShortcut] = useState<Shortcut | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key === ' ' ? 'Space' : e.key;
      const normalizedKey = key.length === 1 ? key.toUpperCase() : key;
      
      setPressedKeys(prev => {
        const newSet = new Set(prev);
        if (e.ctrlKey) newSet.add('Ctrl');
        if (e.shiftKey) newSet.add('Shift');
        if (e.altKey) newSet.add('Alt');
        if (e.metaKey) newSet.add('Win');
        if (!['Control', 'Shift', 'Alt', 'Meta'].includes(key)) {
          newSet.add(normalizedKey);
        }
        return newSet;
      });
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key === ' ' ? 'Space' : e.key;
      const normalizedKey = key.length === 1 ? key.toUpperCase() : key;
      
      setPressedKeys(prev => {
        const newSet = new Set(prev);
        if (!e.ctrlKey) newSet.delete('Ctrl');
        if (!e.shiftKey) newSet.delete('Shift');
        if (!e.altKey) newSet.delete('Alt');
        if (!e.metaKey) newSet.delete('Win');
        newSet.delete(normalizedKey);
        return newSet;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    if (pressedKeys.size > 0) {
      const match = shortcuts.find(s => 
        s.keys.length === pressedKeys.size &&
        s.keys.every(k => pressedKeys.has(k))
      );
      setMatchedShortcut(match || null);
    } else {
      setMatchedShortcut(null);
    }
  }, [pressedKeys, shortcuts]);

  const filteredShortcuts = shortcuts.filter(s => {
    const matchesSearch = s.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         s.keys.some(k => k.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === '全部' || s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const groupedShortcuts = filteredShortcuts.reduce((acc, shortcut) => {
    if (!acc[shortcut.category]) {
      acc[shortcut.category] = [];
    }
    acc[shortcut.category].push(shortcut);
    return acc;
  }, {} as Record<string, Shortcut[]>);

  return (
    <div className="app">
      <header className="header">
        <h1>⌨️ 快捷键指南</h1>
        <p className="subtitle">常用软件快捷键速查</p>
      </header>

      {/* Key Press Display */}
      <div className="key-press-display">
        <div className="pressed-keys">
          {pressedKeys.size === 0 ? (
            <span className="placeholder">按下任意快捷键组合...</span>
          ) : (
            Array.from(pressedKeys).map(key => (
              <span key={key} className="key-cap pressed">{key}</span>
            ))
          )}
        </div>
        {matchedShortcut && (
          <div className="matched-shortcut">
            <span className="match-label">匹配:</span>
            <span className="match-description">{matchedShortcut.description}</span>
            <span className="match-app">({matchedShortcut.application})</span>
          </div>
        )}
      </div>

      <div className="toolbar">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 搜索快捷键..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="category-filter">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={selectedCategory === cat ? 'active' : ''}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <main className="shortcuts-container">
        {Object.entries(groupedShortcuts).map(([category, items]) => (
          <section key={category} className="category-section">
            <h2 className="category-title">
              {category === 'VS Code' && '💻 '}
              {category === 'Windows' && '🪟 '}
              {category === 'Chrome' && '🌐 '}
              {category === '通用' && '🔧 '}
              {category}
            </h2>
            <div className="shortcuts-grid">
              {items.map(shortcut => (
                <div 
                  key={shortcut.id} 
                  className={`shortcut-card ${matchedShortcut?.id === shortcut.id ? 'highlighted' : ''}`}
                >
                  <div className="shortcut-keys">
                    {shortcut.keys.map((key, index) => (
                      <span key={index}>
                        <span className="key-cap">{key}</span>
                        {index < shortcut.keys.length - 1 && <span className="plus">+</span>}
                      </span>
                    ))}
                  </div>
                  <p className="shortcut-description">{shortcut.description}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="footer">
        <p>💡 提示: 在页面上按下快捷键组合，会自动识别并高亮显示</p>
      </footer>
    </div>
  );
}

export default App;
