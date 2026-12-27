import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingAssignmentCreateWithoutVerifiedByInput } from './csp-housing-assignment-create-without-verified-by.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentCreateOrConnectWithoutVerifiedByInput } from './csp-housing-assignment-create-or-connect-without-verified-by.input';
import { CspHousingAssignmentCreateManyVerifiedByInputEnvelope } from './csp-housing-assignment-create-many-verified-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingAssignmentWhereUniqueInput } from './csp-housing-assignment-where-unique.input';

@InputType()
export class CspHousingAssignmentUncheckedCreateNestedManyWithoutVerifiedByInput {

    @Field(() => [CspHousingAssignmentCreateWithoutVerifiedByInput], {nullable:true})
    @Type(() => CspHousingAssignmentCreateWithoutVerifiedByInput)
    create?: Array<CspHousingAssignmentCreateWithoutVerifiedByInput>;

    @Field(() => [CspHousingAssignmentCreateOrConnectWithoutVerifiedByInput], {nullable:true})
    @Type(() => CspHousingAssignmentCreateOrConnectWithoutVerifiedByInput)
    connectOrCreate?: Array<CspHousingAssignmentCreateOrConnectWithoutVerifiedByInput>;

    @Field(() => CspHousingAssignmentCreateManyVerifiedByInputEnvelope, {nullable:true})
    @Type(() => CspHousingAssignmentCreateManyVerifiedByInputEnvelope)
    createMany?: CspHousingAssignmentCreateManyVerifiedByInputEnvelope;

    @Field(() => [CspHousingAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>>;
}
