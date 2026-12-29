import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors } from '@/constants/theme';

type Props = {
    label: string;
    placeholder: string;
    value?: string;
};

export default function Dropdown({ label, placeholder, value }: Props) {
    return (
        <View style={styles.wrapper}>
            <Text style={styles.label}>{label}</Text>
            <Pressable style={styles.box}>
                <Text style={value ? styles.value: styles.placeholder}>{value || placeholder}</Text>
                <Ionicons name="chevron-down" size={18} color={colors.maroon}/>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: { gap: 6 },
    label: { color: colors.text, fontWeight: '700' },
    box: {
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        padding: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    }, 
    value: { color: colors.text },
    placeholder:{ color: colors.muted },
});
