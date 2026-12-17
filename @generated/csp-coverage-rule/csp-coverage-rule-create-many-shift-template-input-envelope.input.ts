import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleCreateManyShiftTemplateInput } from './csp-coverage-rule-create-many-shift-template.input';
import { Type } from 'class-transformer';

@InputType()
export class CspCoverageRuleCreateManyShiftTemplateInputEnvelope {

    @Field(() => [CspCoverageRuleCreateManyShiftTemplateInput], {nullable:false})
    @Type(() => CspCoverageRuleCreateManyShiftTemplateInput)
    data!: Array<CspCoverageRuleCreateManyShiftTemplateInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
