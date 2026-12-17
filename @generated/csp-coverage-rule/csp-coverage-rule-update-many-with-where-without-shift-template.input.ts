import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleScalarWhereInput } from './csp-coverage-rule-scalar-where.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleUpdateManyMutationInput } from './csp-coverage-rule-update-many-mutation.input';

@InputType()
export class CspCoverageRuleUpdateManyWithWhereWithoutShiftTemplateInput {

    @Field(() => CspCoverageRuleScalarWhereInput, {nullable:false})
    @Type(() => CspCoverageRuleScalarWhereInput)
    where!: CspCoverageRuleScalarWhereInput;

    @Field(() => CspCoverageRuleUpdateManyMutationInput, {nullable:false})
    @Type(() => CspCoverageRuleUpdateManyMutationInput)
    data!: CspCoverageRuleUpdateManyMutationInput;
}
