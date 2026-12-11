"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"

const ArrowLeft = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </svg>
)

const ArrowRight = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
)

const CheckCircle = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)

const Shield = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
  </svg>
)

export default function QuestionnairePage() {
  const [step, setStep] = useState(1)
  const totalSteps = 10

  const [formData, setFormData] = useState({
    // Section 1
    companyName: "",
    role: "",
    foundingYear: "",
    companySize: "",
    operatingRegion: "",
    // Section 2
    activeClients: "",
    portfoliosSupervised: "",
    aum: "",
    custodianBanks: "",
    custodianNames: "",
    // Section 3
    currentTools: [] as string[],
    pmsName: "",
    pmsUsageDuration: "",
    pmsUsageFrequency: "",
    satisfactionLevel: 5,
    // Section 4
    pmsMainTasks: [] as string[],
    manualWorkPercentage: "",
    multiCustodyConsolidation: "",
    reportingFrequency: "",
    customReports: "",
    // Section 5
    timeConsumingTasks: [] as string[],
    pmsIrritants: [] as string[],
    missingFeatures: "",
    operationalRisks: [] as string[],
    efficiencyRating: 5,
    // Section 6
    essentialFeatures: [] as string[],
    priorityRanking: {} as Record<string, number>,
    aiImportance: "",
    aiUseCases: [] as string[],
    pmsExpectations: "",
    // Section 7
    swissHosting: "",
    complianceSensitivity: "",
    internalControls: [] as string[],
    requiredIntegrations: "",
    // Section 8
    monthlyBudget: "",
    billingPreference: "",
    consideringSwitching: "",
    switchingReason: "",
    decisionTimeline: "",
    selectionCriteria: [] as string[],
    // Section 9
    yearsExperience: "",
    clientSegment: "",
    managementStyle: "",
    investmentStrategy: "",
    techOpenness: "",
    // Section 10
    wantsDemo: "",
    presentationPreference: "",
    wantsUpdates: "",
    preferredContact: "",
    contactInfo: "",
    additionalNeeds: "",
  })

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCheckboxChange = (field: string, value: string, checked: boolean) => {
    const currentValues = formData[field as keyof typeof formData] as string[]
    if (checked) {
      updateFormData(field, [...currentValues, value])
    } else {
      updateFormData(
        field,
        currentValues.filter((v) => v !== value),
      )
    }
  }

  const handleSubmit = async () => {
    console.log("[v0] Form submitted:", formData)
    // TODO: Send to API endpoint
    alert("Merci pour votre participation ! Notre équipe vous contactera dans les 24 heures.")
  }

  const progress = (step / totalSteps) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#1e3a5f] to-[#2c5282] rounded-xl flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">W</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] bg-clip-text text-transparent">
              WealthPower
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4 text-[#1e3a5f]" />
              <span>Données sécurisées</span>
            </div>
            <Button variant="ghost" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#1e3a5f]/10 mb-4">
            <CheckCircle className="h-8 w-8 text-[#1e3a5f]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] bg-clip-text text-transparent">
            Évaluez vos besoins avec précision
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Ce questionnaire stratégique nous permet de comprendre vos défis actuels et de vous proposer une solution
            sur mesure qui transformera votre gestion de portefeuille.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4af7a]/10 border border-[#d4af7a]/20">
            <span className="text-sm font-medium text-[#1e3a5f]">⏱️ Temps estimé : 8-10 minutes</span>
          </div>
        </div>

        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-[#1e3a5f]">
              Section {step} sur {totalSteps}
            </span>
            <span className="text-sm font-semibold text-[#1e3a5f]">{Math.round(progress)}% complété</span>
          </div>
          <Progress value={progress} className="h-3 bg-slate-200" />
        </div>

        {step === 1 && (
          <Card className="border-2 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-[#2c5282]/5 border-b">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#1e3a5f] text-white flex items-center justify-center font-bold text-lg">
                  1
                </div>
                <CardTitle className="text-2xl">Identification & Confiance</CardTitle>
              </div>
              <CardDescription className="text-base">Commençons par vous connaître</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-8">
              <div className="space-y-3">
                <Label htmlFor="companyName" className="text-base font-semibold">
                  1. Nom de votre entreprise *
                </Label>
                <Input
                  id="companyName"
                  placeholder="Entrez le nom de votre entreprise"
                  value={formData.companyName}
                  onChange={(e) => updateFormData("companyName", e.target.value)}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">2. Votre rôle au sein de l'organisation *</Label>
                <RadioGroup
                  value={formData.role}
                  onValueChange={(value) => updateFormData("role", value)}
                  className="space-y-3"
                >
                  {["Wealth Manager", "Portfolio Manager", "CIO", "CEO", "Compliance Officer", "Analyst", "Autre"].map(
                    (role) => (
                      <div
                        key={role}
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <RadioGroupItem value={role} id={`role-${role}`} className="mt-0" />
                        <Label htmlFor={`role-${role}`} className="font-normal cursor-pointer text-base flex-1">
                          {role}
                        </Label>
                      </div>
                    ),
                  )}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label htmlFor="foundingYear" className="text-base font-semibold">
                  3. Année de création de l'entreprise *
                </Label>
                <Input
                  id="foundingYear"
                  type="number"
                  placeholder="Ex: 2015"
                  value={formData.foundingYear}
                  onChange={(e) => updateFormData("foundingYear", e.target.value)}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">4. Taille de votre structure *</Label>
                <RadioGroup
                  value={formData.companySize}
                  onValueChange={(value) => updateFormData("companySize", value)}
                  className="grid grid-cols-2 gap-3"
                >
                  {["1–5", "6–15", "16–30", "+30 collaborateurs"].map((size) => (
                    <div
                      key={size}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={size} id={`size-${size}`} />
                      <Label htmlFor={`size-${size}`} className="font-normal cursor-pointer text-base">
                        {size}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">5. Votre entreprise opère principalement en... *</Label>
                <RadioGroup
                  value={formData.operatingRegion}
                  onValueChange={(value) => updateFormData("operatingRegion", value)}
                  className="space-y-3"
                >
                  {["Suisse", "Europe", "International", "Multi-juridiction"].map((region) => (
                    <div
                      key={region}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <RadioGroupItem value={region} id={`region-${region}`} />
                      <Label htmlFor={`region-${region}`} className="font-normal cursor-pointer text-base">
                        {region}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card className="border-2 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-[#2c5282]/5 border-b">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#1e3a5f] text-white flex items-center justify-center font-bold text-lg">
                  2
                </div>
                <CardTitle className="text-2xl">Activité & Volume</CardTitle>
              </div>
              <CardDescription className="text-base">Comprenons l'envergure de votre activité</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-8">
              <div className="space-y-3">
                <Label className="text-base font-semibold">6. Combien de clients actifs gérez-vous ? *</Label>
                <RadioGroup
                  value={formData.activeClients}
                  onValueChange={(value) => updateFormData("activeClients", value)}
                  className="grid grid-cols-2 gap-3"
                >
                  {["<20", "20–50", "50–150", "150+"].map((count) => (
                    <div
                      key={count}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={count} id={`clients-${count}`} />
                      <Label htmlFor={`clients-${count}`} className="font-normal cursor-pointer text-base">
                        {count}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label htmlFor="portfoliosSupervised" className="text-base font-semibold">
                  7. Nombre de portefeuilles supervisés *
                </Label>
                <Input
                  id="portfoliosSupervised"
                  type="number"
                  placeholder="Ex: 75"
                  value={formData.portfoliosSupervised}
                  onChange={(e) => updateFormData("portfoliosSupervised", e.target.value)}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">8. AUM approximatif géré *</Label>
                <RadioGroup
                  value={formData.aum}
                  onValueChange={(value) => updateFormData("aum", value)}
                  className="space-y-3"
                >
                  {["<20M", "20–50M", "50–150M", "150–500M", "500M+"].map((aum) => (
                    <div
                      key={aum}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <RadioGroupItem value={aum} id={`aum-${aum}`} />
                      <Label htmlFor={`aum-${aum}`} className="font-normal cursor-pointer text-base">
                        {aum}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">9. Nombre de banques dépositaires utilisées *</Label>
                <RadioGroup
                  value={formData.custodianBanks}
                  onValueChange={(value) => updateFormData("custodianBanks", value)}
                  className="grid grid-cols-2 gap-3"
                >
                  {["1", "2–3", "4–6", "6+"].map((banks) => (
                    <div
                      key={banks}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={banks} id={`banks-${banks}`} />
                      <Label htmlFor={`banks-${banks}`} className="font-normal cursor-pointer text-base">
                        {banks}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label htmlFor="custodianNames" className="text-base font-semibold">
                  10. Nom des banques dépositaires principales
                </Label>
                <Textarea
                  id="custodianNames"
                  placeholder="Ex: UBS, Credit Suisse, Pictet..."
                  rows={3}
                  value={formData.custodianNames}
                  onChange={(e) => updateFormData("custodianNames", e.target.value)}
                  className="text-base"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card className="border-2 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-[#2c5282]/5 border-b">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#1e3a5f] text-white flex items-center justify-center font-bold text-lg">
                  3
                </div>
                <CardTitle className="text-2xl">Outils & Systèmes Actuels</CardTitle>
              </div>
              <CardDescription className="text-base">Analysons vos solutions existantes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-8">
              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  11. Quels outils utilisez-vous actuellement pour la gestion de portefeuille ? *
                </Label>
                <div className="space-y-3">
                  {["Excel", "PMS existant", "CRM interne", "Core banking", "Aucun", "Autre"].map((tool) => (
                    <div
                      key={tool}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <Checkbox
                        id={`tool-${tool}`}
                        checked={formData.currentTools.includes(tool)}
                        onCheckedChange={(checked) => handleCheckboxChange("currentTools", tool, checked as boolean)}
                      />
                      <Label htmlFor={`tool-${tool}`} className="font-normal cursor-pointer text-base flex-1">
                        {tool}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {formData.currentTools.includes("PMS existant") && (
                <div className="space-y-3 p-4 bg-slate-50 rounded-lg">
                  <Label htmlFor="pmsName" className="text-base font-semibold">
                    12. Si PMS existant : lequel ?
                  </Label>
                  <Input
                    id="pmsName"
                    placeholder="Nom du PMS"
                    value={formData.pmsName}
                    onChange={(e) => updateFormData("pmsName", e.target.value)}
                    className="h-12 text-base bg-white"
                  />
                </div>
              )}

              {formData.currentTools.includes("PMS existant") && (
                <>
                  <div className="space-y-3">
                    <Label className="text-base font-semibold">
                      13. Depuis combien de temps utilisez-vous ce PMS ?
                    </Label>
                    <RadioGroup
                      value={formData.pmsUsageDuration}
                      onValueChange={(value) => updateFormData("pmsUsageDuration", value)}
                      className="grid grid-cols-2 gap-3"
                    >
                      {["<1 an", "1–3 ans", "3–5 ans", "+5 ans"].map((duration) => (
                        <div
                          key={duration}
                          className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                        >
                          <RadioGroupItem value={duration} id={`duration-${duration}`} />
                          <Label htmlFor={`duration-${duration}`} className="font-normal cursor-pointer text-base">
                            {duration}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-base font-semibold">14. À quelle fréquence l'utilisez-vous ?</Label>
                    <RadioGroup
                      value={formData.pmsUsageFrequency}
                      onValueChange={(value) => updateFormData("pmsUsageFrequency", value)}
                      className="space-y-3"
                    >
                      {["Quotidiennement", "Plusieurs fois par semaine", "Hebdomadaire", "Occasionnel"].map((freq) => (
                        <div
                          key={freq}
                          className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                        >
                          <RadioGroupItem value={freq} id={`freq-${freq}`} />
                          <Label htmlFor={`freq-${freq}`} className="font-normal cursor-pointer text-base">
                            {freq}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                </>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-base font-semibold">15. Niveau général de satisfaction</Label>
                  <span className="text-2xl font-bold text-[#1e3a5f]">{formData.satisfactionLevel}/10</span>
                </div>
                <Slider
                  value={[formData.satisfactionLevel]}
                  onValueChange={(value) => updateFormData("satisfactionLevel", value[0])}
                  min={1}
                  max={10}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Très insatisfait</span>
                  <span>Très satisfait</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 4 && (
          <Card className="border-2 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-[#2c5282]/5 border-b">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#1e3a5f] text-white flex items-center justify-center font-bold text-lg">
                  4
                </div>
                <CardTitle className="text-2xl">Usage Opérationnel</CardTitle>
              </div>
              <CardDescription className="text-base">Comment utilisez-vous vos outils au quotidien ?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-8">
              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  16. Pour quelles tâches utilisez-vous principalement votre PMS actuel ? *
                </Label>
                <div className="space-y-3">
                  {["Consolidation", "Reporting", "Transactions", "Compliance", "Suivi risques", "CRM", "Autre"].map(
                    (task) => (
                      <div
                        key={task}
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <Checkbox
                          id={`pmstask-${task}`}
                          checked={formData.pmsMainTasks.includes(task)}
                          onCheckedChange={(checked) => handleCheckboxChange("pmsMainTasks", task, checked as boolean)}
                        />
                        <Label htmlFor={`pmstask-${task}`} className="font-normal cursor-pointer text-base flex-1">
                          {task}
                        </Label>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  17. Quel pourcentage de votre travail est encore manuel ? *
                </Label>
                <RadioGroup
                  value={formData.manualWorkPercentage}
                  onValueChange={(value) => updateFormData("manualWorkPercentage", value)}
                  className="grid grid-cols-2 gap-3"
                >
                  {["<20%", "20–40%", "40–60%", ">60%"].map((percent) => (
                    <div
                      key={percent}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={percent} id={`manual-${percent}`} />
                      <Label htmlFor={`manual-${percent}`} className="font-normal cursor-pointer text-base">
                        {percent}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  18. Le PMS actuel permet-il une consolidation multi-custody fluide ? *
                </Label>
                <RadioGroup
                  value={formData.multiCustodyConsolidation}
                  onValueChange={(value) => updateFormData("multiCustodyConsolidation", value)}
                  className="grid grid-cols-3 gap-3"
                >
                  {["Oui", "Partiellement", "Non"].map((answer) => (
                    <div
                      key={answer}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={answer} id={`consolidation-${answer}`} />
                      <Label htmlFor={`consolidation-${answer}`} className="font-normal cursor-pointer text-base">
                        {answer}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  19. À quelle fréquence préparez-vous des reportings clients ? *
                </Label>
                <RadioGroup
                  value={formData.reportingFrequency}
                  onValueChange={(value) => updateFormData("reportingFrequency", value)}
                  className="grid grid-cols-2 gap-3"
                >
                  {["Hebdo", "Mensuel", "Trimestriel", "Sur demande"].map((freq) => (
                    <div
                      key={freq}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={freq} id={`reporting-${freq}`} />
                      <Label htmlFor={`reporting-${freq}`} className="font-normal cursor-pointer text-base">
                        {freq}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  20. Créez-vous des rapports personnalisés pour différents types de clients ? *
                </Label>
                <RadioGroup
                  value={formData.customReports}
                  onValueChange={(value) => updateFormData("customReports", value)}
                  className="grid grid-cols-2 gap-3"
                >
                  {["Oui", "Non"].map((answer) => (
                    <div
                      key={answer}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={answer} id={`custom-${answer}`} />
                      <Label htmlFor={`custom-${answer}`} className="font-normal cursor-pointer text-base">
                        {answer}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 5 && (
          <Card className="border-2 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-[#2c5282]/5 border-b">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#1e3a5f] text-white flex items-center justify-center font-bold text-lg">
                  5
                </div>
                <CardTitle className="text-2xl">Frustrations & Limites Actuelles</CardTitle>
              </div>
              <CardDescription className="text-base">Identifions les points de friction</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-8">
              <div className="space-y-3">
                <Label className="text-base font-semibold">21. Quelles sont les tâches les plus chronophages ? *</Label>
                <div className="space-y-3">
                  {["Reporting", "Consolidation", "KYC", "Transactions", "Gestion documentaire", "Autre"].map(
                    (task) => (
                      <div
                        key={task}
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <Checkbox
                          id={`timeconsume-${task}`}
                          checked={formData.timeConsumingTasks.includes(task)}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange("timeConsumingTasks", task, checked as boolean)
                          }
                        />
                        <Label htmlFor={`timeconsume-${task}`} className="font-normal cursor-pointer text-base flex-1">
                          {task}
                        </Label>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">22. Les plus grands irritants de votre PMS actuel ? *</Label>
                <div className="space-y-3">
                  {[
                    "Lenteur",
                    "Manque d'automatisation",
                    "Bugs",
                    "Interface compliquée",
                    "Manque de données",
                    "Mauvais support",
                    "Prix",
                    "Autre",
                  ].map((irritant) => (
                    <div
                      key={irritant}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <Checkbox
                        id={`irritant-${irritant}`}
                        checked={formData.pmsIrritants.includes(irritant)}
                        onCheckedChange={(checked) =>
                          handleCheckboxChange("pmsIrritants", irritant, checked as boolean)
                        }
                      />
                      <Label htmlFor={`irritant-${irritant}`} className="font-normal cursor-pointer text-base flex-1">
                        {irritant}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="missingFeatures" className="text-base font-semibold">
                  23. Quelles fonctionnalités vous manquent aujourd'hui ?
                </Label>
                <Textarea
                  id="missingFeatures"
                  placeholder="Décrivez les fonctionnalités manquantes..."
                  rows={4}
                  value={formData.missingFeatures}
                  onChange={(e) => updateFormData("missingFeatures", e.target.value)}
                  className="text-base"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  24. Quels risques opérationnels craignez-vous le plus ? *
                </Label>
                <div className="space-y-3">
                  {["Erreur humaine", "Données incohérentes", "Mauvaise consolidation", "Manque d'audit", "Autre"].map(
                    (risk) => (
                      <div
                        key={risk}
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <Checkbox
                          id={`risk-${risk}`}
                          checked={formData.operationalRisks.includes(risk)}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange("operationalRisks", risk, checked as boolean)
                          }
                        />
                        <Label htmlFor={`risk-${risk}`} className="font-normal cursor-pointer text-base flex-1">
                          {risk}
                        </Label>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-base font-semibold">
                    25. Votre PMS améliore-t-il réellement votre efficacité ?
                  </Label>
                  <span className="text-2xl font-bold text-[#1e3a5f]">{formData.efficiencyRating}/10</span>
                </div>
                <Slider
                  value={[formData.efficiencyRating]}
                  onValueChange={(value) => updateFormData("efficiencyRating", value[0])}
                  min={1}
                  max={10}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Pas du tout</span>
                  <span>Énormément</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 6 && (
          <Card className="border-2 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-[#2c5282]/5 border-b">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#1e3a5f] text-white flex items-center justify-center font-bold text-lg">
                  6
                </div>
                <CardTitle className="text-2xl">Priorités Fonctionnelles</CardTitle>
              </div>
              <CardDescription className="text-base">Définissons votre PMS idéal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-8">
              <div className="space-y-3">
                <Label className="text-base font-semibold">26. Fonctionnalités essentielles pour vous *</Label>
                <div className="space-y-3">
                  {[
                    "Consolidation multi-custody",
                    "Reporting PDF/HTML",
                    "Dashboard interactif",
                    "CRM intégré",
                    "Module AML/KYC",
                    "Performance & attribution",
                    "API bancaires",
                    "Alertes & monitoring",
                    "Automatisation",
                    "IA intégrée",
                  ].map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <Checkbox
                        id={`essential-${feature}`}
                        checked={formData.essentialFeatures.includes(feature)}
                        onCheckedChange={(checked) =>
                          handleCheckboxChange("essentialFeatures", feature, checked as boolean)
                        }
                      />
                      <Label htmlFor={`essential-${feature}`} className="font-normal cursor-pointer text-base flex-1">
                        {feature}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  28. Importance de l'intelligence artificielle dans un PMS *
                </Label>
                <RadioGroup
                  value={formData.aiImportance}
                  onValueChange={(value) => updateFormData("aiImportance", value)}
                  className="grid grid-cols-2 gap-3"
                >
                  {["Très importante", "Moyenne", "Faible", "Pas nécessaire"].map((importance) => (
                    <div
                      key={importance}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={importance} id={`ai-importance-${importance}`} />
                      <Label htmlFor={`ai-importance-${importance}`} className="font-normal cursor-pointer text-base">
                        {importance}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">29. Quels cas d'usage IA seraient utiles ? *</Label>
                <div className="space-y-3">
                  {[
                    "Analyse automatique",
                    "Suggestions d'allocation",
                    "Détection anomalies",
                    "Rédaction de rapports",
                    "Autre",
                  ].map((useCase) => (
                    <div
                      key={useCase}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <Checkbox
                        id={`ai-usecase-${useCase}`}
                        checked={formData.aiUseCases.includes(useCase)}
                        onCheckedChange={(checked) => handleCheckboxChange("aiUseCases", useCase, checked as boolean)}
                      />
                      <Label htmlFor={`ai-usecase-${useCase}`} className="font-normal cursor-pointer text-base flex-1">
                        {useCase}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="pmsExpectations" className="text-base font-semibold">
                  30. Attentes principales dans un PMS moderne
                </Label>
                <Textarea
                  id="pmsExpectations"
                  placeholder="Partagez vos attentes pour un PMS moderne..."
                  rows={5}
                  value={formData.pmsExpectations}
                  onChange={(e) => updateFormData("pmsExpectations", e.target.value)}
                  className="text-base"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {step === 7 && (
          <Card className="border-2 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-[#2c5282]/5 border-b">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#1e3a5f] text-white flex items-center justify-center font-bold text-lg">
                  7
                </div>
                <CardTitle className="text-2xl">Sécurité, Compliance & Données</CardTitle>
              </div>
              <CardDescription className="text-base">Vos exigences en matière de conformité</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-8">
              <div className="space-y-3">
                <Label className="text-base font-semibold">31. Votre PMS doit-il être hébergé en Suisse ? *</Label>
                <RadioGroup
                  value={formData.swissHosting}
                  onValueChange={(value) => updateFormData("swissHosting", value)}
                  className="grid grid-cols-3 gap-3"
                >
                  {["Oui", "Indifférent", "Non"].map((answer) => (
                    <div
                      key={answer}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={answer} id={`hosting-${answer}`} />
                      <Label htmlFor={`hosting-${answer}`} className="font-normal cursor-pointer text-base">
                        {answer}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  32. Sensibilité à la conformité (FINMA, LSFIN, MIFID, AML, etc.) *
                </Label>
                <RadioGroup
                  value={formData.complianceSensitivity}
                  onValueChange={(value) => updateFormData("complianceSensitivity", value)}
                  className="grid grid-cols-3 gap-3"
                >
                  {["Élevée", "Modérée", "Faible"].map((level) => (
                    <div
                      key={level}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={level} id={`compliance-${level}`} />
                      <Label htmlFor={`compliance-${level}`} className="font-normal cursor-pointer text-base">
                        {level}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">33. Outils de contrôle interne requis ? *</Label>
                <div className="space-y-3">
                  {["Journal d'audit", "Validation 4 yeux", "Monitoring", "Risk scoring", "Autre"].map((control) => (
                    <div
                      key={control}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <Checkbox
                        id={`control-${control}`}
                        checked={formData.internalControls.includes(control)}
                        onCheckedChange={(checked) =>
                          handleCheckboxChange("internalControls", control, checked as boolean)
                        }
                      />
                      <Label htmlFor={`control-${control}`} className="font-normal cursor-pointer text-base flex-1">
                        {control}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="requiredIntegrations" className="text-base font-semibold">
                  34. Intégrations obligatoires ?
                </Label>
                <Textarea
                  id="requiredIntegrations"
                  placeholder="Noms de banques, CRM, outils internes, etc."
                  rows={4}
                  value={formData.requiredIntegrations}
                  onChange={(e) => updateFormData("requiredIntegrations", e.target.value)}
                  className="text-base"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {step === 8 && (
          <Card className="border-2 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-[#2c5282]/5 border-b">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#1e3a5f] text-white flex items-center justify-center font-bold text-lg">
                  8
                </div>
                <CardTitle className="text-2xl">Budget & Décision</CardTitle>
              </div>
              <CardDescription className="text-base">Cadrons votre projet d'investissement</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-8">
              <div className="space-y-3">
                <Label className="text-base font-semibold">35. Budget mensuel idéal pour un PMS *</Label>
                <RadioGroup
                  value={formData.monthlyBudget}
                  onValueChange={(value) => updateFormData("monthlyBudget", value)}
                  className="space-y-3"
                >
                  {["<200 CHF", "200–400", "400–800", "800–1500", "1500+"].map((budget) => (
                    <div
                      key={budget}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <RadioGroupItem value={budget} id={`budget-${budget}`} />
                      <Label htmlFor={`budget-${budget}`} className="font-normal cursor-pointer text-base">
                        {budget}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">36. Mode de facturation préféré *</Label>
                <RadioGroup
                  value={formData.billingPreference}
                  onValueChange={(value) => updateFormData("billingPreference", value)}
                  className="grid grid-cols-3 gap-3"
                >
                  {["Mensuel", "Annuel", "À l'usage"].map((billing) => (
                    <div
                      key={billing}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={billing} id={`billing-${billing}`} />
                      <Label htmlFor={`billing-${billing}`} className="font-normal cursor-pointer text-base">
                        {billing}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">37. Envisagez-vous de changer de PMS ? *</Label>
                <RadioGroup
                  value={formData.consideringSwitching}
                  onValueChange={(value) => updateFormData("consideringSwitching", value)}
                  className="grid grid-cols-3 gap-3"
                >
                  {["Oui", "Non", "Peut-être"].map((answer) => (
                    <div
                      key={answer}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={answer} id={`switching-${answer}`} />
                      <Label htmlFor={`switching-${answer}`} className="font-normal cursor-pointer text-base">
                        {answer}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {formData.consideringSwitching === "Oui" && (
                <div className="space-y-3 p-4 bg-slate-50 rounded-lg">
                  <Label htmlFor="switchingReason" className="text-base font-semibold">
                    38. Si oui, pourquoi ?
                  </Label>
                  <Textarea
                    id="switchingReason"
                    placeholder="Expliquez vos motivations..."
                    rows={4}
                    value={formData.switchingReason}
                    onChange={(e) => updateFormData("switchingReason", e.target.value)}
                    className="text-base bg-white"
                  />
                </div>
              )}

              <div className="space-y-3">
                <Label className="text-base font-semibold">39. Horizon de décision *</Label>
                <RadioGroup
                  value={formData.decisionTimeline}
                  onValueChange={(value) => updateFormData("decisionTimeline", value)}
                  className="grid grid-cols-2 gap-3"
                >
                  {["Immédiat", "1–3 mois", "3–6 mois", "+6 mois"].map((timeline) => (
                    <div
                      key={timeline}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={timeline} id={`decision-${timeline}`} />
                      <Label htmlFor={`decision-${timeline}`} className="font-normal cursor-pointer text-base">
                        {timeline}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">40. Critères principaux de choix d'un PMS *</Label>
                <div className="space-y-3">
                  {["Prix", "Simplicité", "Rapidité", "IA", "API", "Service client", "Sécurité", "Reporting"].map(
                    (criterion) => (
                      <div
                        key={criterion}
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <Checkbox
                          id={`criterion-${criterion}`}
                          checked={formData.selectionCriteria.includes(criterion)}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange("selectionCriteria", criterion, checked as boolean)
                          }
                        />
                        <Label
                          htmlFor={`criterion-${criterion}`}
                          className="font-normal cursor-pointer text-base flex-1"
                        >
                          {criterion}
                        </Label>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 9 && (
          <Card className="border-2 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-[#2c5282]/5 border-b">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#1e3a5f] text-white flex items-center justify-center font-bold text-lg">
                  9
                </div>
                <CardTitle className="text-2xl">Profil & Influence</CardTitle>
              </div>
              <CardDescription className="text-base">Pour une étude de marché plus complète</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-8">
              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  41. Nombre d'années d'expérience dans la gestion de portefeuille *
                </Label>
                <RadioGroup
                  value={formData.yearsExperience}
                  onValueChange={(value) => updateFormData("yearsExperience", value)}
                  className="grid grid-cols-2 gap-3"
                >
                  {["<3 ans", "3–7 ans", "7–15 ans", "15+"].map((years) => (
                    <div
                      key={years}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={years} id={`experience-${years}`} />
                      <Label htmlFor={`experience-${years}`} className="font-normal cursor-pointer text-base">
                        {years}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">42. Quel est votre segment client principal ? *</Label>
                <RadioGroup
                  value={formData.clientSegment}
                  onValueChange={(value) => updateFormData("clientSegment", value)}
                  className="space-y-3"
                >
                  {["HNWI", "UHNWI", "Institutional", "Retail", "Family office"].map((segment) => (
                    <div
                      key={segment}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <RadioGroupItem value={segment} id={`segment-${segment}`} />
                      <Label htmlFor={`segment-${segment}`} className="font-normal cursor-pointer text-base">
                        {segment}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">43. Votre style de gestion ? *</Label>
                <RadioGroup
                  value={formData.managementStyle}
                  onValueChange={(value) => updateFormData("managementStyle", value)}
                  className="grid grid-cols-3 gap-3"
                >
                  {["Discrétionnaire", "Advisory", "Gestion hybride"].map((style) => (
                    <div
                      key={style}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={style} id={`style-${style}`} />
                      <Label htmlFor={`style-${style}`} className="font-normal cursor-pointer text-base">
                        {style}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">44. Votre stratégie *</Label>
                <RadioGroup
                  value={formData.investmentStrategy}
                  onValueChange={(value) => updateFormData("investmentStrategy", value)}
                  className="grid grid-cols-2 gap-3"
                >
                  {["Conservatrice", "Modérée", "Dynamique", "Sur mesure"].map((strategy) => (
                    <div
                      key={strategy}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={strategy} id={`strategy-${strategy}`} />
                      <Label htmlFor={`strategy-${strategy}`} className="font-normal cursor-pointer text-base">
                        {strategy}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  45. Votre niveau d'ouverture aux nouvelles technologies *
                </Label>
                <RadioGroup
                  value={formData.techOpenness}
                  onValueChange={(value) => updateFormData("techOpenness", value)}
                  className="grid grid-cols-3 gap-3"
                >
                  {["Élevé", "Moyen", "Faible"].map((level) => (
                    <div
                      key={level}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={level} id={`tech-${level}`} />
                      <Label htmlFor={`tech-${level}`} className="font-normal cursor-pointer text-base">
                        {level}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 10 && (
          <Card className="border-2 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#1e3a5f]/5 to-[#2c5282]/5 border-b">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#1e3a5f] text-white flex items-center justify-center font-bold text-lg">
                  10
                </div>
                <CardTitle className="text-2xl">Intérêt pour WealthPower</CardTitle>
              </div>
              <CardDescription className="text-base">Dernière étape : restons en contact</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-8">
              <div className="space-y-3">
                <Label className="text-base font-semibold">46. Souhaitez-vous tester une version démo ? *</Label>
                <RadioGroup
                  value={formData.wantsDemo}
                  onValueChange={(value) => updateFormData("wantsDemo", value)}
                  className="grid grid-cols-3 gap-3"
                >
                  {["Oui", "Non", "Peut-être"].map((answer) => (
                    <div
                      key={answer}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={answer} id={`demo-${answer}`} />
                      <Label htmlFor={`demo-${answer}`} className="font-normal cursor-pointer text-base">
                        {answer}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">47. Quel type de présentation préférez-vous ? *</Label>
                <RadioGroup
                  value={formData.presentationPreference}
                  onValueChange={(value) => updateFormData("presentationPreference", value)}
                  className="space-y-3"
                >
                  {["Visio live", "Vidéo enregistrée", "Documentation PDF", "Accès sandbox"].map((pref) => (
                    <div
                      key={pref}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <RadioGroupItem value={pref} id={`pres-${pref}`} />
                      <Label htmlFor={`pres-${pref}`} className="font-normal cursor-pointer text-base">
                        {pref}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  48. Souhaitez-vous être informé des nouveautés WealthPower ? *
                </Label>
                <RadioGroup
                  value={formData.wantsUpdates}
                  onValueChange={(value) => updateFormData("wantsUpdates", value)}
                  className="grid grid-cols-2 gap-3"
                >
                  {["Oui", "Non"].map((answer) => (
                    <div
                      key={answer}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={answer} id={`updates-${answer}`} />
                      <Label htmlFor={`updates-${answer}`} className="font-normal cursor-pointer text-base">
                        {answer}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">49. Meilleur moyen de vous contacter *</Label>
                <RadioGroup
                  value={formData.preferredContact}
                  onValueChange={(value) => updateFormData("preferredContact", value)}
                  className="grid grid-cols-3 gap-3"
                >
                  {["Email", "Téléphone", "Visio"].map((method) => (
                    <div
                      key={method}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-[#1e3a5f] transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={method} id={`contact-${method}`} />
                      <Label htmlFor={`contact-${method}`} className="font-normal cursor-pointer text-base">
                        {method}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label htmlFor="contactInfo" className="text-base font-semibold">
                  50. Vos coordonnées *
                </Label>
                <Input
                  id="contactInfo"
                  placeholder="Email, téléphone, ou lien LinkedIn"
                  value={formData.contactInfo}
                  onChange={(e) => updateFormData("contactInfo", e.target.value)}
                  className="h-12 text-base"
                />
                <p className="text-xs text-muted-foreground">Ces informations resteront strictement confidentielles</p>
              </div>

              <div className="space-y-3">
                <Label htmlFor="additionalNeeds" className="text-base font-semibold">
                  51. Avez-vous des besoins particuliers que nous n'avons pas abordés ?
                </Label>
                <Textarea
                  id="additionalNeeds"
                  placeholder="Ajoutez toute information complémentaire..."
                  rows={5}
                  value={formData.additionalNeeds}
                  onChange={(e) => updateFormData("additionalNeeds", e.target.value)}
                  className="text-base"
                />
              </div>

              <div className="p-6 bg-gradient-to-r from-[#1e3a5f]/10 to-[#2c5282]/10 rounded-xl border-2 border-[#1e3a5f]/20">
                <p className="text-sm text-center text-[#1e3a5f] font-medium">
                  🔒 Vos données sont protégées et utilisées uniquement pour personnaliser votre expérience WealthPower
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex items-center justify-between mt-10 gap-4">
          {step > 1 ? (
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              className="h-12 px-6 text-base font-medium border-2 hover:bg-slate-50"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Précédent
            </Button>
          ) : (
            <div />
          )}

          {step < totalSteps ? (
            <Button
              onClick={() => setStep(step + 1)}
              className="h-12 px-8 text-base font-semibold bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] hover:from-[#2c5282] hover:to-[#1e3a5f] shadow-lg"
            >
              Continuer
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              className="h-12 px-8 text-base font-semibold bg-gradient-to-r from-[#d4af7a] to-[#c4994e] hover:from-[#c4994e] hover:to-[#d4af7a] text-[#1e3a5f] shadow-lg"
            >
              <CheckCircle className="h-5 w-5 mr-2" />
              Envoyer ma réponse
            </Button>
          )}
        </div>

        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>
            Une question ? Contactez-nous à{" "}
            <a href="mailto:contact@wealthpower.com" className="text-[#1e3a5f] font-medium hover:underline">
              contact@wealthpower.com
            </a>
          </p>
        </div>
      </main>
    </div>
  )
}
