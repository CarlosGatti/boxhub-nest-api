import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleUpdateWithoutPostInput } from './csp-coverage-rule-update-without-post.input';

@InputType()
export class CspCoverageRuleUpdateWithWhereUniqueWithoutPostInput {

    @Field(() => CspCoverageRuleWhereUniqueInput, {nullable:false})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    where!: Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>;

    @Field(() => CspCoverageRuleUpdateWithoutPostInput, {nullable:false})
    @Type(() => CspCoverageRuleUpdateWithoutPostInput)
    data!: CspCoverageRuleUpdateWithoutPostInput;
}
