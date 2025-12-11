import { Box, Link } from '@mui/material';
import React from 'react';

import { UiTypography } from '@/components/';

import styles from './styles';

function ContactEmail(): React.ReactElement {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@example.com';
  
  return (
    <Box sx={styles.emailWrapper}>
      <UiTypography variant="medium15" sx={styles.emailText}>
        <Link href={`mailto:${email}`} sx={styles.emailLink}>
          {email}
        </Link>
      </UiTypography>
    </Box>
  );
}

export default ContactEmail;
