import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateCreateWithoutAssignmentsInput } from './csp-inmate-create-without-assignments.input';
import { Type } from 'class-transformer';
import { CspInmateCreateOrConnectWithoutAssignmentsInput } from './csp-inmate-create-or-connect-without-assignments.input';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';

@InputType()
export class CspInmateCreateNestedOneWithoutAssignmentsInput {

    @Field(() => CspInmateCreateWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspInmateCreateWithoutAssignmentsInput)
    create?: CspInmateCreateWithoutAssignmentsInput;

    @Field(() => CspInmateCreateOrConnectWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspInmateCreateOrConnectWithoutAssignmentsInput)
    connectOrCreate?: CspInmateCreateOrConnectWithoutAssignmentsInput;

    @Field(() => CspInmateWhereUniqueInput, {nullable:true})
    @Type(() => CspInmateWhereUniqueInput)
    connect?: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;
}
