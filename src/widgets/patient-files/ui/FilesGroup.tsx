import { Text, View } from 'react-native';
import type { PatientFile, PatientFileGroup } from '../../../entities/patient-file';
import type { AppTheme } from '../../../shared/config/theme';
import { FileCard } from './FileCard';

type FilesGroupProps = {
  group: PatientFileGroup;
  theme: AppTheme;
  onFilePress: (file: PatientFile) => void;
};

export const FilesGroup = ({ group, theme, onFilePress }: FilesGroupProps) => {
  const imageFiles = group.files.filter(
    (file) => file.type === 'photo' || file.type === 'ct'
  );

  const documentFiles = group.files.filter(
    (file) => file.type === 'document'
  );

  return (
    <View style={{ marginBottom: 36 }}>
      <View
        style={{
          marginBottom: 16,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Text style={{ color: theme.text, fontSize: 20, fontWeight: '700' }}>
          {group.title}
        </Text>

        {group.title === 'Дата 3' && (
          <Text style={{ color: theme.accent, fontSize: 13, fontWeight: '700' }}>
            Показать все
          </Text>
        )}
      </View>

      {imageFiles.length > 0 && (
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            rowGap: 20,
            columnGap: 16,
            marginBottom: documentFiles.length > 0 ? 20 : 0,
          }}
        >
          {imageFiles.map((file) => (
            <FileCard
              key={file.id}
              file={file}
              theme={theme}
              onPress={onFilePress}
            />
          ))}
        </View>
      )}

      {documentFiles.length > 0 && (
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            rowGap: 16,
            columnGap: 16,
          }}
        >
          {documentFiles.map((file) => (
            <FileCard
              key={file.id}
              file={file}
              theme={theme}
              onPress={onFilePress}
            />
          ))}
        </View>
      )}
    </View>
  );
};