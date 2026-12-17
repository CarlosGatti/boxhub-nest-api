import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspCoverageRuleUpdateManyMutationInput } from './csp-coverage-rule-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleWhereInput } from './csp-coverage-rule-where.input';

@ArgsType()
export class UpdateManyCspCoverageRuleArgs {

    @Field(() => CspCoverageRuleUpdateManyMutationInput, {nullable:false})
    @Type(() => CspCoverageRuleUpdateManyMutationInput)
    data!: CspCoverageRuleUpdateManyMutationInput;

    @Field(() => CspCoverageRuleWhereInput, {nullable:true})
    @Type(() => CspCoverageRuleWhereInput)
    where?: CspCoverageRuleWhereInput;
}
