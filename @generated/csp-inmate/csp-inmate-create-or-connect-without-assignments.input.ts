import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { Type } from 'class-transformer';
import { CspInmateCreateWithoutAssignmentsInput } from './csp-inmate-create-without-assignments.input';

@InputType()
export class CspInmateCreateOrConnectWithoutAssignmentsInput {

    @Field(() => CspInmateWhereUniqueInput, {nullable:false})
    @Type(() => CspInmateWhereUniqueInput)
    where!: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;

    @Field(() => CspInmateCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspInmateCreateWithoutAssignmentsInput)
    create!: CspInmateCreateWithoutAssignmentsInput;
}
