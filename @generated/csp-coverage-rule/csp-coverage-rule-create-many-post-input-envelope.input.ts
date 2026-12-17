import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleCreateManyPostInput } from './csp-coverage-rule-create-many-post.input';
import { Type } from 'class-transformer';

@InputType()
export class CspCoverageRuleCreateManyPostInputEnvelope {

    @Field(() => [CspCoverageRuleCreateManyPostInput], {nullable:false})
    @Type(() => CspCoverageRuleCreateManyPostInput)
    data!: Array<CspCoverageRuleCreateManyPostInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
