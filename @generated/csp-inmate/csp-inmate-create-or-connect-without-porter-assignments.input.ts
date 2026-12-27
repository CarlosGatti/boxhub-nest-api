import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { Type } from 'class-transformer';
import { CspInmateCreateWithoutPorterAssignmentsInput } from './csp-inmate-create-without-porter-assignments.input';

@InputType()
export class CspInmateCreateOrConnectWithoutPorterAssignmentsInput {

    @Field(() => CspInmateWhereUniqueInput, {nullable:false})
    @Type(() => CspInmateWhereUniqueInput)
    where!: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;

    @Field(() => CspInmateCreateWithoutPorterAssignmentsInput, {nullable:false})
    @Type(() => CspInmateCreateWithoutPorterAssignmentsInput)
    create!: CspInmateCreateWithoutPorterAssignmentsInput;
}
