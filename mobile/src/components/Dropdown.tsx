import { useState } from 'react';
import { colors } from '@/constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
    label: string;
    placeholder: string;
    value?: string;
    options: string[];
};

export default function Dropdown({ label, placeholder, value, options }: Props) {
    const [open, setOpen] = useState(false);
    return (
        <View style={styles.wrapper}>
            <Text style={styles.label}>{label}</Text>
            <Pressable style={styles.box} onPress={() => setOpen(!open)}>
                <Text style={value ? styles.value: styles.placeholder}>{value || placeholder}</Text>
                <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={colors.maroon}/>
            </Pressable>
            {open && (
                <View style={styles.list}>
                    {options.map((item) => (
                        <Text key={item} style={styles.option}>{item}</Text>
                    ))}
                </View>
            )}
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
    list: {
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        overflow: 'hidden',
    },
    option: { padding: 12, color: colors.text },
});