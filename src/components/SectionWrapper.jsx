import React from 'react';
import { motion } from 'framer-motion';

const SectionWrapper = ({ children, className = "" }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
            transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1] // Custom ease-out expo
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default SectionWrapper;

