import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Calculadora() {
  const [telaAtual, setTelaAtual] = useState('calculadora');
  const [mostrarValor, setMostrarValor] = useState('0');
  const [valorAnterior, setValorAnterior] = useState(null);
  const [operador, setOperador] = useState(null);

  const BotaoNumeros = (num) => {
    if (mostrarValor === '0') {
      setMostrarValor(num);
    } else {
      setMostrarValor(mostrarValor + num);
    }
  };

  const BotaoOperadores = (op) => {
    setOperador(op);
    setValorAnterior(mostrarValor);
    setMostrarValor('0');
  };

  const calcular = () => {
    if (!operador || !valorAnterior) return;

    const atual = parseFloat(mostrarValor);
    const anterior = parseFloat(valorAnterior);
    let result = 0;

    if (operador === '*') result = anterior * atual;
    if (operador === '-') result = anterior - atual;
    if (operador === '+') result = anterior + atual;
    if (operador === '/') result = anterior / atual;

    setMostrarValor(String(result));
    setOperador(null);
    setValorAnterior(null);
  };

  const limparTela = () => {
    setMostrarValor('0');
    setOperador(null);
    setValorAnterior(null);
  };


  if (telaAtual === 'about') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Sobre o App</Text>
        <Text style={styles.aboutText}>Calculadora simples feita com React Native.</Text>
        
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={() => setTelaAtual('calculator')}
        >
          <Text style={styles.actionButtonText}>Voltar para Calculadora</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{mostrarValor}</Text>
      </View>

      <View style={styles.keyboard}>
        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => BotaoNumeros('7')}>
            <Text style={styles.buttonText}>7</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => BotaoNumeros('8')}>
            <Text style={styles.buttonText}>8</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => BotaoNumeros('9')}>
            <Text style={styles.buttonText}>9</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.operatorButton]} onPress={() => BotaoOperadores('/')}>
            <Text style={styles.buttonText}>÷</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => BotaoNumeros('4')}>
            <Text style={styles.buttonText}>4</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => BotaoNumeros('5')}>
            <Text style={styles.buttonText}>5</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => BotaoNumeros('6')}>
            <Text style={styles.buttonText}>6</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.operatorButton]} onPress={() => BotaoOperadores('*')}>
            <Text style={styles.buttonText}>×</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => BotaoNumeros('1')}>
            <Text style={styles.buttonText}>1</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => BotaoNumeros('2')}>
            <Text style={styles.buttonText}>2</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => BotaoNumeros('3')}>
            <Text style={styles.buttonText}>3</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.operatorButton]} onPress={() => BotaoOperadores('-')}>
            <Text style={styles.buttonText}>-</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, styles.clearButton]} onPress={limparTela}>
            <Text style={styles.buttonText}>C</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => BotaoNumeros('0')}>
            <Text style={styles.buttonText}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.equalButton]} onPress={calcular}>
            <Text style={styles.buttonText}>=</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.operatorButton]} onPress={() => BotaoOperadores('+')}>
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity 
        style={{ marginTop: 30 }} 
        onPress={() => setTelaAtual('about')}
      >
        <Text style={{ color: '#007BFF', fontSize: 16 }}>Ir para a tela Sobre</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  displayContainer: {
    width: '100%',
    backgroundColor: '#222',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'flex-end',
  },
  displayText: {
    color: '#fff',
    fontSize: 48,
    fontWeight: 'bold',
  },
  keyboard: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  button: {
    width: 70,
    height: 70,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 35,
  },
  buttonText: {
    fontSize: 28,
    color: '#333',
    fontWeight: 'bold',
  },
  operatorButton: {
    backgroundColor: '#ff9500',
  },
  clearButton: {
    backgroundColor: '#ff3b30',
  },
  equalButton: {
    backgroundColor: '#34c759',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 16,
    marginBottom: 30,
  },
  actionButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 8,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});