import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspCoverageRuleCreateManyInput } from './csp-coverage-rule-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspCoverageRuleArgs {

    @Field(() => [CspCoverageRuleCreateManyInput], {nullable:false})
    @Type(() => CspCoverageRuleCreateManyInput)
    data!: Array<CspCoverageRuleCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
