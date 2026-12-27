import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateCreateWithoutPorterAssignmentsInput } from './csp-inmate-create-without-porter-assignments.input';
import { Type } from 'class-transformer';
import { CspInmateCreateOrConnectWithoutPorterAssignmentsInput } from './csp-inmate-create-or-connect-without-porter-assignments.input';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';

@InputType()
export class CspInmateCreateNestedOneWithoutPorterAssignmentsInput {

    @Field(() => CspInmateCreateWithoutPorterAssignmentsInput, {nullable:true})
    @Type(() => CspInmateCreateWithoutPorterAssignmentsInput)
    create?: CspInmateCreateWithoutPorterAssignmentsInput;

    @Field(() => CspInmateCreateOrConnectWithoutPorterAssignmentsInput, {nullable:true})
    @Type(() => CspInmateCreateOrConnectWithoutPorterAssignmentsInput)
    connectOrCreate?: CspInmateCreateOrConnectWithoutPorterAssignmentsInput;

    @Field(() => CspInmateWhereUniqueInput, {nullable:true})
    @Type(() => CspInmateWhereUniqueInput)
    connect?: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;
}
