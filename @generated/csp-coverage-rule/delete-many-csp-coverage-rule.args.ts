import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspCoverageRuleWhereInput } from './csp-coverage-rule-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspCoverageRuleArgs {

    @Field(() => CspCoverageRuleWhereInput, {nullable:true})
    @Type(() => CspCoverageRuleWhereInput)
    where?: CspCoverageRuleWhereInput;
}
