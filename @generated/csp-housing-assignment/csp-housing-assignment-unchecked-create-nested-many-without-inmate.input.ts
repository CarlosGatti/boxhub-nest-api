import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingAssignmentCreateWithoutInmateInput } from './csp-housing-assignment-create-without-inmate.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentCreateOrConnectWithoutInmateInput } from './csp-housing-assignment-create-or-connect-without-inmate.input';
import { CspHousingAssignmentCreateManyInmateInputEnvelope } from './csp-housing-assignment-create-many-inmate-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspHousingAssignmentWhereUniqueInput } from './csp-housing-assignment-where-unique.input';

@InputType()
export class CspHousingAssignmentUncheckedCreateNestedManyWithoutInmateInput {

    @Field(() => [CspHousingAssignmentCreateWithoutInmateInput], {nullable:true})
    @Type(() => CspHousingAssignmentCreateWithoutInmateInput)
    create?: Array<CspHousingAssignmentCreateWithoutInmateInput>;

    @Field(() => [CspHousingAssignmentCreateOrConnectWithoutInmateInput], {nullable:true})
    @Type(() => CspHousingAssignmentCreateOrConnectWithoutInmateInput)
    connectOrCreate?: Array<CspHousingAssignmentCreateOrConnectWithoutInmateInput>;

    @Field(() => CspHousingAssignmentCreateManyInmateInputEnvelope, {nullable:true})
    @Type(() => CspHousingAssignmentCreateManyInmateInputEnvelope)
    createMany?: CspHousingAssignmentCreateManyInmateInputEnvelope;

    @Field(() => [CspHousingAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>>;
}
