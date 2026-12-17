import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleCreateWithoutPostInput } from './csp-coverage-rule-create-without-post.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleCreateOrConnectWithoutPostInput } from './csp-coverage-rule-create-or-connect-without-post.input';
import { CspCoverageRuleUpsertWithWhereUniqueWithoutPostInput } from './csp-coverage-rule-upsert-with-where-unique-without-post.input';
import { CspCoverageRuleCreateManyPostInputEnvelope } from './csp-coverage-rule-create-many-post-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';
import { CspCoverageRuleUpdateWithWhereUniqueWithoutPostInput } from './csp-coverage-rule-update-with-where-unique-without-post.input';
import { CspCoverageRuleUpdateManyWithWhereWithoutPostInput } from './csp-coverage-rule-update-many-with-where-without-post.input';
import { CspCoverageRuleScalarWhereInput } from './csp-coverage-rule-scalar-where.input';

@InputType()
export class CspCoverageRuleUncheckedUpdateManyWithoutPostNestedInput {

    @Field(() => [CspCoverageRuleCreateWithoutPostInput], {nullable:true})
    @Type(() => CspCoverageRuleCreateWithoutPostInput)
    create?: Array<CspCoverageRuleCreateWithoutPostInput>;

    @Field(() => [CspCoverageRuleCreateOrConnectWithoutPostInput], {nullable:true})
    @Type(() => CspCoverageRuleCreateOrConnectWithoutPostInput)
    connectOrCreate?: Array<CspCoverageRuleCreateOrConnectWithoutPostInput>;

    @Field(() => [CspCoverageRuleUpsertWithWhereUniqueWithoutPostInput], {nullable:true})
    @Type(() => CspCoverageRuleUpsertWithWhereUniqueWithoutPostInput)
    upsert?: Array<CspCoverageRuleUpsertWithWhereUniqueWithoutPostInput>;

    @Field(() => CspCoverageRuleCreateManyPostInputEnvelope, {nullable:true})
    @Type(() => CspCoverageRuleCreateManyPostInputEnvelope)
    createMany?: CspCoverageRuleCreateManyPostInputEnvelope;

    @Field(() => [CspCoverageRuleWhereUniqueInput], {nullable:true})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>>;

    @Field(() => [CspCoverageRuleWhereUniqueInput], {nullable:true})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>>;

    @Field(() => [CspCoverageRuleWhereUniqueInput], {nullable:true})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>>;

    @Field(() => [CspCoverageRuleWhereUniqueInput], {nullable:true})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>>;

    @Field(() => [CspCoverageRuleUpdateWithWhereUniqueWithoutPostInput], {nullable:true})
    @Type(() => CspCoverageRuleUpdateWithWhereUniqueWithoutPostInput)
    update?: Array<CspCoverageRuleUpdateWithWhereUniqueWithoutPostInput>;

    @Field(() => [CspCoverageRuleUpdateManyWithWhereWithoutPostInput], {nullable:true})
    @Type(() => CspCoverageRuleUpdateManyWithWhereWithoutPostInput)
    updateMany?: Array<CspCoverageRuleUpdateManyWithWhereWithoutPostInput>;

    @Field(() => [CspCoverageRuleScalarWhereInput], {nullable:true})
    @Type(() => CspCoverageRuleScalarWhereInput)
    deleteMany?: Array<CspCoverageRuleScalarWhereInput>;
}
