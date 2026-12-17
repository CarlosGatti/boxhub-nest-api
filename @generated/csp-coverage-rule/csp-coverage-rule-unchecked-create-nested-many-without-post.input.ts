import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleCreateWithoutPostInput } from './csp-coverage-rule-create-without-post.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleCreateOrConnectWithoutPostInput } from './csp-coverage-rule-create-or-connect-without-post.input';
import { CspCoverageRuleCreateManyPostInputEnvelope } from './csp-coverage-rule-create-many-post-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';

@InputType()
export class CspCoverageRuleUncheckedCreateNestedManyWithoutPostInput {

    @Field(() => [CspCoverageRuleCreateWithoutPostInput], {nullable:true})
    @Type(() => CspCoverageRuleCreateWithoutPostInput)
    create?: Array<CspCoverageRuleCreateWithoutPostInput>;

    @Field(() => [CspCoverageRuleCreateOrConnectWithoutPostInput], {nullable:true})
    @Type(() => CspCoverageRuleCreateOrConnectWithoutPostInput)
    connectOrCreate?: Array<CspCoverageRuleCreateOrConnectWithoutPostInput>;

    @Field(() => CspCoverageRuleCreateManyPostInputEnvelope, {nullable:true})
    @Type(() => CspCoverageRuleCreateManyPostInputEnvelope)
    createMany?: CspCoverageRuleCreateManyPostInputEnvelope;

    @Field(() => [CspCoverageRuleWhereUniqueInput], {nullable:true})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>>;
}
