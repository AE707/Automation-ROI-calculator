import { useState, useMemo } from 'react';
import ParameterSlider from '@/components/ParameterSlider';
import KPICard from '@/components/KPICard';
import ValueDisplay from '@/components/ValueDisplay';
import ROISummaryTable from '@/components/ROISummaryTable';

export default function Home() {
  // Engineering Hours Reclaimed Parameters
  const [manualProcessTime, setManualProcessTime] = useState(45);
  const [automatedProcessTime, setAutomatedProcessTime] = useState(3);
  const [monthlyTicketVolume, setMonthlyTicketVolume] = useState(2000);
  const [engineeringHourlyRate, setEngineeringHourlyRate] = useState(85);

  // Operational Error Reduction Parameters
  const [errorRateBefore, setErrorRateBefore] = useState(5);
  const [errorRateAfter, setErrorRateAfter] = useState(0.5);
  const [costPerIncident, setCostPerIncident] = useState(250);
  const [monthlyIncidentVolume, setMonthlyIncidentVolume] = useState(1000);

  // Process Velocity Improvement Parameters
  const [manualCycleTime, setManualCycleTime] = useState(3);
  const [automatedCycleTime, setAutomatedCycleTime] = useState(0.01);
  const [lostDealRate, setLostDealRate] = useState(15);
  const [averageDealSize, setAverageDealSize] = useState(50);
  const [monthlyQuoteVolume, setMonthlyQuoteVolume] = useState(100);

  // Team Cost
  const [teamCostPerMonth, setTeamCostPerMonth] = useState(80);

  // Calculate KPIs
  const kpiEHR = useMemo(() => {
    const timeSaved = manualProcessTime - automatedProcessTime;
    return timeSaved * monthlyTicketVolume * engineeringHourlyRate;
  }, [manualProcessTime, automatedProcessTime, monthlyTicketVolume, engineeringHourlyRate]);

  const kpiOER = useMemo(() => {
    const errorReduction = (errorRateBefore - errorRateAfter) / 100;
    return errorReduction * monthlyIncidentVolume * costPerIncident;
  }, [errorRateBefore, errorRateAfter, monthlyIncidentVolume, costPerIncident]);

  const kpiPVI = useMemo(() => {
    const cycleTimeSaved = manualCycleTime - automatedCycleTime;
    const dealLossReduction = (lostDealRate / 100) * (averageDealSize * 1000);
    return cycleTimeSaved * monthlyQuoteVolume * dealLossReduction;
  }, [manualCycleTime, automatedCycleTime, lostDealRate, averageDealSize, monthlyQuoteVolume]);

  const monthlyValue = useMemo(() => {
    return kpiEHR + kpiOER + kpiPVI;
  }, [kpiEHR, kpiOER, kpiPVI]);

  const annualValue = useMemo(() => {
    return monthlyValue * 12;
  }, [monthlyValue]);

  const roiMultiplier = useMemo(() => {
    const teamCostAnnual = teamCostPerMonth * 12 * 1000;
    if (teamCostAnnual === 0) return 0;
    return annualValue / teamCostAnnual;
  }, [annualValue, teamCostPerMonth]);

  const netROIMonthly = useMemo(() => {
    return monthlyValue - (teamCostPerMonth * 1000);
  }, [monthlyValue, teamCostPerMonth]);

  const netROIAnnual = useMemo(() => {
    return annualValue - (teamCostPerMonth * 12 * 1000);
  }, [annualValue, teamCostPerMonth]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-amber-600 tracking-wide">
                INTERNAL TOOLING & AUTOMATION
              </h1>
              <p className="text-slate-400 text-sm sm:text-base mt-2">
                Adjust the inputs — prove the value live.
              </p>
            </div>
            <div className="bg-slate-700 rounded-lg px-4 py-3 border border-slate-600 min-w-fit">
              <p className="text-slate-300 text-xs sm:text-sm font-medium">every $1 invested returns</p>
              <p className="text-emerald-400 text-2xl sm:text-3xl font-bold">
                {roiMultiplier.toFixed(2)}x
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <KPICard
            label="KPI 01 - EHR"
            value={kpiEHR}
            description="Engineering hours reclaimed"
          />
          <KPICard
            label="KPI 02 - OER"
            value={kpiOER}
            description="Operational error reduction"
          />
          <KPICard
            label="KPI 03 - PVI"
            value={kpiPVI}
            description="Process velocity improvement"
          />
        </div>

        {/* Parameters Sections */}
        <div className="space-y-6 mb-8">
          {/* Engineering Hours Reclaimed */}
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
            <h2 className="text-amber-600 text-sm font-bold tracking-widest mb-6 flex items-center">
              <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full mr-2"></span>
              ENGINEERING HOURS RECLAIMED — PARAMETERS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ParameterSlider
                label="Manual process time"
                value={manualProcessTime}
                onChange={setManualProcessTime}
                min={1}
                max={120}
                unit="min"
              />
              <ParameterSlider
                label="Automated process time"
                value={automatedProcessTime}
                onChange={setAutomatedProcessTime}
                min={0}
                max={60}
                unit="min"
                step={0.1}
              />
              <ParameterSlider
                label="Monthly ticket volume"
                value={monthlyTicketVolume}
                onChange={setMonthlyTicketVolume}
                min={100}
                max={10000}
                unit=""
              />
              <ParameterSlider
                label="Engineering hourly rate"
                value={engineeringHourlyRate}
                onChange={setEngineeringHourlyRate}
                min={25}
                max={200}
                unit="$/hr"
              />
            </div>
          </div>

          {/* Operational Error Reduction */}
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
            <h2 className="text-blue-400 text-sm font-bold tracking-widest mb-6 flex items-center">
              <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full mr-2"></span>
              OPERATIONAL ERROR REDUCTION — PARAMETERS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ParameterSlider
                label="Error rate before"
                value={errorRateBefore}
                onChange={setErrorRateBefore}
                min={0.1}
                max={20}
                unit="%"
                step={0.1}
              />
              <ParameterSlider
                label="Error rate after"
                value={errorRateAfter}
                onChange={setErrorRateAfter}
                min={0}
                max={10}
                unit="%"
                step={0.1}
              />
              <ParameterSlider
                label="Cost per incident"
                value={costPerIncident}
                onChange={setCostPerIncident}
                min={50}
                max={1000}
                unit="$"
              />
              <ParameterSlider
                label="Monthly incident volume"
                value={monthlyIncidentVolume}
                onChange={setMonthlyIncidentVolume}
                min={100}
                max={5000}
                unit=""
              />
            </div>
          </div>

          {/* Process Velocity Improvement */}
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
            <h2 className="text-purple-400 text-sm font-bold tracking-widest mb-6 flex items-center">
              <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full mr-2"></span>
              PROCESS VELOCITY IMPROVEMENT — PARAMETERS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ParameterSlider
                label="Manual cycle time"
                value={manualCycleTime}
                onChange={setManualCycleTime}
                min={0.1}
                max={30}
                unit="days"
                step={0.1}
              />
              <ParameterSlider
                label="Automated cycle time"
                value={automatedCycleTime}
                onChange={setAutomatedCycleTime}
                min={0}
                max={5}
                unit="days"
                step={0.01}
              />
              <ParameterSlider
                label="Lost deal rate"
                value={lostDealRate}
                onChange={setLostDealRate}
                min={0}
                max={50}
                unit="%"
                step={0.1}
              />
              <ParameterSlider
                label="Average deal size"
                value={averageDealSize}
                onChange={setAverageDealSize}
                min={10}
                max={500}
                unit="$0k"
              />
              <ParameterSlider
                label="Monthly quote volume"
                value={monthlyQuoteVolume}
                onChange={setMonthlyQuoteVolume}
                min={10}
                max={1000}
                unit=""
              />
            </div>
          </div>
        </div>

        {/* Monthly/Annual Value Display */}
        <div className="bg-slate-700 rounded-lg p-6 border border-slate-600 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ValueDisplay
              label="MONTHLY VALUE"
              value={monthlyValue}
            />
            <ValueDisplay
              label="ANNUAL VALUE"
              value={annualValue}
            />
          </div>
        </div>

        {/* ROI Summary Table */}
        <div className="bg-slate-700 rounded-lg p-6 border border-slate-600 mb-8">
          <h2 className="text-slate-300 text-sm font-bold tracking-widest mb-6">
            ROI SUMMARY — CFO VIEW
          </h2>
          <ROISummaryTable
            kpiEHR={kpiEHR}
            kpiOER={kpiOER}
            kpiPVI={kpiPVI}
            monthlyValue={monthlyValue}
            annualValue={annualValue}
            teamCostPerMonth={teamCostPerMonth}
            onTeamCostChange={setTeamCostPerMonth}
            netROIMonthly={netROIMonthly}
            netROIAnnual={netROIAnnual}
          />
        </div>

        {/* Footer Section */}
        <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
          <h2 className="text-slate-300 text-sm font-bold tracking-widest mb-4">
            WHY THIS IS A REACT APP — NOT RETOOL
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            The CFO doesn't have a Retool account. Neither does your board. This tool runs at a URL, opens in any browser, and requires no login. The technology choice is itself the answer to assessment question one: Retool is the right tool for internal operators — React is the right tool for stakeholders. Knowing which is which is the job.
          </p>
        </div>
      </div>
    </div>
  );
}
