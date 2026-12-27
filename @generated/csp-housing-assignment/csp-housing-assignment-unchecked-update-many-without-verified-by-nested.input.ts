import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingAssignmentCreateWithoutVerifiedByInput } from './csp-housing-assignment-create-without-verified-by.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentCreateOrConnectWithoutVerifiedByInput } from './csp-housing-assignment-create-or-connect-without-verified-by.input';
import { CspHousingAssignmentUpsertWithWhereUniqueWithoutVerifiedByInput } from './csp-housing-assignment-upsert-with-where-unique-without-verified-by.input';
import { CspHousingAssignmentCreateManyVerifiedByInputEnvelope } from './csp-housing-assignment-create-many-verified-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingAssignmentWhereUniqueInput } from './csp-housing-assignment-where-unique.input';
import { CspHousingAssignmentUpdateWithWhereUniqueWithoutVerifiedByInput } from './csp-housing-assignment-update-with-where-unique-without-verified-by.input';
import { CspHousingAssignmentUpdateManyWithWhereWithoutVerifiedByInput } from './csp-housing-assignment-update-many-with-where-without-verified-by.input';
import { CspHousingAssignmentScalarWhereInput } from './csp-housing-assignment-scalar-where.input';

@InputType()
export class CspHousingAssignmentUncheckedUpdateManyWithoutVerifiedByNestedInput {

    @Field(() => [CspHousingAssignmentCreateWithoutVerifiedByInput], {nullable:true})
    @Type(() => CspHousingAssignmentCreateWithoutVerifiedByInput)
    create?: Array<CspHousingAssignmentCreateWithoutVerifiedByInput>;

    @Field(() => [CspHousingAssignmentCreateOrConnectWithoutVerifiedByInput], {nullable:true})
    @Type(() => CspHousingAssignmentCreateOrConnectWithoutVerifiedByInput)
    connectOrCreate?: Array<CspHousingAssignmentCreateOrConnectWithoutVerifiedByInput>;

    @Field(() => [CspHousingAssignmentUpsertWithWhereUniqueWithoutVerifiedByInput], {nullable:true})
    @Type(() => CspHousingAssignmentUpsertWithWhereUniqueWithoutVerifiedByInput)
    upsert?: Array<CspHousingAssignmentUpsertWithWhereUniqueWithoutVerifiedByInput>;

    @Field(() => CspHousingAssignmentCreateManyVerifiedByInputEnvelope, {nullable:true})
    @Type(() => CspHousingAssignmentCreateManyVerifiedByInputEnvelope)
    createMany?: CspHousingAssignmentCreateManyVerifiedByInputEnvelope;

    @Field(() => [CspHousingAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspHousingAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspHousingAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspHousingAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspHousingAssignmentUpdateWithWhereUniqueWithoutVerifiedByInput], {nullable:true})
    @Type(() => CspHousingAssignmentUpdateWithWhereUniqueWithoutVerifiedByInput)
    update?: Array<CspHousingAssignmentUpdateWithWhereUniqueWithoutVerifiedByInput>;

    @Field(() => [CspHousingAssignmentUpdateManyWithWhereWithoutVerifiedByInput], {nullable:true})
    @Type(() => CspHousingAssignmentUpdateManyWithWhereWithoutVerifiedByInput)
    updateMany?: Array<CspHousingAssignmentUpdateManyWithWhereWithoutVerifiedByInput>;

    @Field(() => [CspHousingAssignmentScalarWhereInput], {nullable:true})
    @Type(() => CspHousingAssignmentScalarWhereInput)
    deleteMany?: Array<CspHousingAssignmentScalarWhereInput>;
}
