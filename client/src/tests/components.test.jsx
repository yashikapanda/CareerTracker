import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import DashboardStatCard from '../components/DashboardStatCard';
import ApplicationForm from '../components/ApplicationForm';
import ConfirmationModal from '../components/ConfirmationModal';
import SearchBar from '../components/SearchBar';
import { validateApplicationForm } from '../utils/validators';
import { getSafeExternalUrl, getCompanyInitials } from '../utils/formatters';
import { Briefcase } from 'lucide-react';

describe('CareerTrack Frontend Utilities & Components', () => {
  it('StatusBadge displays status label', () => {
    render(<StatusBadge status="Interview" />);
    expect(screen.getByText('Interview')).toBeInTheDocument();
  });

  it('DashboardStatCard displays label, metric value, and helper text', () => {
    render(
      <DashboardStatCard
        label="Total Applications"
        value={12}
        helper="3 shortlisted"
        icon={Briefcase}
        accent="indigo"
      />
    );
    expect(screen.getByText('Total Applications')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByText('3 shortlisted')).toBeInTheDocument();
  });

  it('ApplicationForm validates required fields and submits sanitized payload', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(
      <MemoryRouter>
        <ApplicationForm onSubmit={onSubmit} submitLabel="Create" />
      </MemoryRouter>
    );

    // Submit empty form -> shows validation errors
    await user.click(screen.getByRole('button', { name: /create/i }));
    expect(screen.getByText('Company name is required.')).toBeInTheDocument();
    expect(screen.getByText('Job title is required.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    // Fill valid fields
    await user.type(screen.getByLabelText(/company name/i), '  Frigga  ');
    await user.type(screen.getByLabelText(/job title/i), 'MERN Developer');
    await user.click(screen.getByRole('button', { name: /create/i }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0].companyName).toBe('Frigga');
    expect(onSubmit.mock.calls[0][0].jobTitle).toBe('MERN Developer');
  });

  it('ConfirmationModal calls onConfirm and onCancel appropriately', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    const onCancel = vi.fn();

    render(
      <ConfirmationModal
        isOpen
        title="Delete?"
        message="Permanent action"
        confirmLabel="Confirm Delete"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    );

    await user.click(screen.getByRole('button', { name: /cancel/i }));
    expect(onCancel).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: /confirm delete/i }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('SearchBar updates and clears query', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<SearchBar value="Stripe" onChange={onChange} />);
    await user.click(screen.getByRole('button', { name: /clear search/i }));
    expect(onChange).toHaveBeenCalledWith('');
  });

  it('validateApplicationForm rejects unsafe URLs', () => {
    const errors = validateApplicationForm({
      companyName: 'Acme',
      jobTitle: 'Engineer',
      jobPostingUrl: 'javascript:alert(1)',
    });
    expect(errors.jobPostingUrl).toBeDefined();
  });

  it('getSafeExternalUrl and getCompanyInitials work as expected', () => {
    expect(getSafeExternalUrl('https://stripe.com/jobs')).toBe(
      'https://stripe.com/jobs'
    );
    expect(getSafeExternalUrl('javascript:void(0)')).toBeNull();
    expect(getCompanyInitials('Frigga Labs')).toBe('FL');
    expect(getCompanyInitials('Stripe')).toBe('ST');
  });
});
