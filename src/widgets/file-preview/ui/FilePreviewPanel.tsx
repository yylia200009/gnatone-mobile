import { Image, Text, TouchableOpacity, View } from 'react-native';
import type { PatientFile } from '../../../entities/patient-file';
import type { AppTheme } from '../../../shared/config/theme';

import DeleteIcon from '../../../../assets/delete.svg';
import DownloadIcon from '../../../../assets/download.svg';
import ArrowLeft from '../../../../assets/arrowLeft.svg';

type FilePreviewPanelProps = {
  file: PatientFile;
  theme: AppTheme;
  onClose: () => void;
};

export const FilePreviewPanel = ({
  file,
  theme,
  onClose,
}: FilePreviewPanelProps) => {
  return (
    <View
      style={{
        width: 300,
        backgroundColor: theme.panel,
        borderRadius: 12,
        padding: 20,
      }}
    >
  <View
  style={{
    height: 36,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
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
    <ArrowLeft width={22} height={22} color={theme.text} />
  </TouchableOpacity>

  <Text
    numberOfLines={1}
    style={{
      flex: 1,
      textAlign: 'center',
      color: theme.text,
      fontSize: 17,
      fontWeight: '700',
    }}
  >
    {file.title}
  </Text>

  <TouchableOpacity
    activeOpacity={0.7}
    onPress={onClose}
    style={{
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <Text style={{ color: theme.text, fontSize: 24, lineHeight: 24 }}>×</Text>
  </TouchableOpacity>
</View>

      {file.imageUrl && (
        <Image
          source={{ uri: file.imageUrl }}
          style={{
            width: '100%',
            height: 210,
            borderRadius: 16,
            backgroundColor: theme.border,
          }}
        />
      )}

      <Text
        style={{
          color: theme.text,
          marginTop: 20,
          fontSize: 13,
          fontWeight: '700',
        }}
      >
        {file.date} · {file.time}
      </Text>

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 20 }}>
  <TouchableOpacity
    activeOpacity={0.8}
    onPress={() => console.log('скачать')}
    style={{
      flex: 1,
      height: 44,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      gap: 8,
    }}
  >
    <DownloadIcon width={16} height={16} color={theme.accent} />

    <Text style={{ color: theme.accent, fontWeight: '700' }}>
      Скачать
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    activeOpacity={0.8}
    onPress={() => console.log('удалить')}
    style={{
      flex: 1,
      height: 44,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.danger,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      gap: 8,
    }}
  >
    <DeleteIcon width={16} height={16} color={theme.danger} />

    <Text style={{ color: theme.danger, fontWeight: '700' }}>
      Удалить
    </Text>
  </TouchableOpacity>
</View>

      <View style={{ marginTop: 32 }}>
        <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}>
          Информация
        </Text>

        <View style={{ marginTop: 18, gap: 14 }}>
          <InfoRow label="Тип файла" value={file.fileType ?? '-'} theme={theme} />
          <InfoRow label="Размер" value={file.size ?? '-'} theme={theme} />
        </View>
      </View>

      <View style={{ marginTop: 32 }}>
        <Text style={{ color: theme.text, fontSize: 15, fontWeight: '700' }}>
          Комментарий
        </Text>

        <Text style={{ color: theme.mutedText, marginTop: 12 }}>
          {file.comment || '-'}
        </Text>
      </View>
    </View>
  );
};

type InfoRowProps = {
  label: string;
  value: string;
  theme: AppTheme;
};

const InfoRow = ({ label, value, theme }: InfoRowProps) => {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text style={{ color: theme.mutedText, fontSize: 13 }}>{label}</Text>
      <Text style={{ color: theme.text, fontSize: 13 }}>{value}</Text>
    </View>
  );
};