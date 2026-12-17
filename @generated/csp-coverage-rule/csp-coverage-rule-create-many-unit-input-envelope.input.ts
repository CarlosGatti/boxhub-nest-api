import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleCreateManyUnitInput } from './csp-coverage-rule-create-many-unit.input';
import { Type } from 'class-transformer';

@InputType()
export class CspCoverageRuleCreateManyUnitInputEnvelope {

    @Field(() => [CspCoverageRuleCreateManyUnitInput], {nullable:false})
    @Type(() => CspCoverageRuleCreateManyUnitInput)
    data!: Array<CspCoverageRuleCreateManyUnitInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
