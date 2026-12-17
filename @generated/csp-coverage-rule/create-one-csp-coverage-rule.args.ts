import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspCoverageRuleCreateInput } from './csp-coverage-rule-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspCoverageRuleArgs {

    @Field(() => CspCoverageRuleCreateInput, {nullable:false})
    @Type(() => CspCoverageRuleCreateInput)
    data!: CspCoverageRuleCreateInput;
}
