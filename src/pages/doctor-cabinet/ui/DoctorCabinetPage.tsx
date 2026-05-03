import { useState } from 'react';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';

import { patientMock } from '../../../entities/patient';
import {
  patientFileGroupsMock,
  type PatientFile,
} from '../../../entities/patient-file';

import { FilePreviewPanel } from '../../../widgets/file-preview';
import { PatientFiles } from '../../../widgets/patient-files';
import { Sidebar } from '../../../widgets/sidebar';

import { darkTheme, lightTheme } from '../../../shared/config/theme';

import ArrowLeft from '../../../../assets/arrowLeft.svg';
import DotsIcon from '../../../../assets/dots.svg';

export const DoctorCabinetPage = () => {
  const [selectedFile, setSelectedFile] = useState<PatientFile | null>(null);
  const [isDark, setIsDark] = useState(false);

const theme = isDark ? darkTheme : lightTheme;
const headerIconColor = isDark ? '#FFFFFF' : '#000000';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <View
        style={{
          flex: 1,
          padding: 24,
          flexDirection: 'row',
          gap: 10,
        }}
      >
<Sidebar
  patient={patientMock}
  theme={theme}
  isDark={isDark}
  onToggleTheme={() => setIsDark((prev) => !prev)}
/>
        <View
          style={{
            flex: 1,
            backgroundColor: theme.panel,
            borderRadius: 12,
            padding: 28,
          }}
        >
      <View
  style={{
    marginBottom: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  }}
>
  <View
    style={{
      flex: 1,
      minWidth: 0,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    }}
  >
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => console.log('назад')}
      style={{
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
<ArrowLeft width={24} height={24} color={headerIconColor} />
    </TouchableOpacity>

    <Text
      numberOfLines={2}
      style={{
        flex: 1,
        minWidth: 0,
        color: theme.text,
        fontSize: 22,
        fontWeight: '700',
        lineHeight: 28,
      }}
    >
      {patientMock.name}
    </Text>
  </View>

  <TouchableOpacity
    activeOpacity={0.7}
    onPress={() => console.log('меню')}
    style={{
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
<DotsIcon width={24} height={24} color={headerIconColor} /> 
 </TouchableOpacity>
</View>

          <PatientFiles
            groups={patientFileGroupsMock}
            theme={theme}
            onFilePress={setSelectedFile}
          />
        </View>

        {selectedFile && (
          <FilePreviewPanel
            file={selectedFile}
            theme={theme}
            onClose={() => setSelectedFile(null)}
          />
        )}
      </View>
    </SafeAreaView>
  );
};