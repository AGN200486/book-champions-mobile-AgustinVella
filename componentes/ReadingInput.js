import { StyleSheet, View, TextInput, Button, Modal } from 'react-native';

const ReadingInput = ({ visible, onChangeText, onPress, onCancel }) => {
  return (
    <Modal visible={visible} animationType='slide'>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder='Ingrese el nombre del libro'
          onChangeText={onChangeText}
        />
        <View style={styles.buttonInputContainer}>
          <View style={styles.buttonInput}>
            <Button title='Cancelar' onPress={onCancel} />
          </View>
          <View style={styles.buttonInput}>
            <Button title='Agregar lectura' onPress={onPress} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    justifyContent: 'center',
    padding: 50,
  },
  textInput: {
    width: '100%',
    marginRight: 8,
    marginVertical: 15,
    padding: 8,
    borderWidth: 1,
    borderColor: '#CCCCCC',
  },
  buttonInputContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  buttonInput: {
    width: '40%',
    marginLeft: 8,
  },
});

export default ReadingInput;