import { Image, Text, TouchableOpacity, View } from 'react-native';
import type { PatientFile } from '../../../entities/patient-file';
import type { AppTheme } from '../../../shared/config/theme';

type FileCardProps = {
  file: PatientFile;
  theme: AppTheme;
  onPress: (file: PatientFile) => void;
};

export const FileCard = ({ file, theme, onPress }: FileCardProps) => {
  const isImageFile = file.type === 'photo' || file.type === 'ct';

  const documentBackground =
    theme.background === '#070B0F' ? '#182129' : '#F5F6F8';

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={() => onPress(file)}
      style={{
        width: isImageFile ? 92 : 156,
        marginRight: 16,
      }}
    >
      {isImageFile ? (
        <Image
          source={{ uri: file.imageUrl }}
          style={{
            width: 92,
            height: 92,
            borderRadius: 12,
            backgroundColor: theme.border,
          }}
        />
      ) : (
        <View
          style={{
            width: 156,
            height: 72,
            borderRadius: 14,
            backgroundColor: documentBackground,
            borderWidth: 1,
            borderColor: theme.border,
            padding: 12,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
          }}
        >
        <View
  style={{
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: theme.background === '#070B0F' ? '#26351C' : '#ECF8DD',
    alignItems: 'center',
    justifyContent: 'center',
  }}
>
  <Text style={{ color: theme.accent, fontSize: 16 }}>▣</Text>
</View>

          <View>
            <Text style={{ color: theme.text, fontSize: 13, fontWeight: '700' }}>
              {file.title}
            </Text>

            <Text style={{ color: theme.mutedText, fontSize: 11 }}>
              {file.date}
            </Text>
          </View>
        </View>
      )}

      {isImageFile && (
        <View style={{ marginTop: 8, alignItems: 'center' }}>
          <Text style={{ color: theme.text, fontSize: 12, fontWeight: '600' }}>
            {file.title}
          </Text>

          <Text style={{ color: theme.mutedText, fontSize: 11 }}>
            {file.date}
          </Text>

          {file.time && (
            <Text style={{ color: theme.mutedText, fontSize: 11 }}>
              {file.time}
            </Text>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};