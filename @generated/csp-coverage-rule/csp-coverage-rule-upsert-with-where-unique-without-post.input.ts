import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleUpdateWithoutPostInput } from './csp-coverage-rule-update-without-post.input';
import { CspCoverageRuleCreateWithoutPostInput } from './csp-coverage-rule-create-without-post.input';

@InputType()
export class CspCoverageRuleUpsertWithWhereUniqueWithoutPostInput {

    @Field(() => CspCoverageRuleWhereUniqueInput, {nullable:false})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    where!: Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>;

    @Field(() => CspCoverageRuleUpdateWithoutPostInput, {nullable:false})
    @Type(() => CspCoverageRuleUpdateWithoutPostInput)
    update!: CspCoverageRuleUpdateWithoutPostInput;

    @Field(() => CspCoverageRuleCreateWithoutPostInput, {nullable:false})
    @Type(() => CspCoverageRuleCreateWithoutPostInput)
    create!: CspCoverageRuleCreateWithoutPostInput;
}
