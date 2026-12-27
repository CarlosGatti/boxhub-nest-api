import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { Type } from 'class-transformer';
import { CspInmateCreateWithoutTemporaryStatusInput } from './csp-inmate-create-without-temporary-status.input';

@InputType()
export class CspInmateCreateOrConnectWithoutTemporaryStatusInput {

    @Field(() => CspInmateWhereUniqueInput, {nullable:false})
    @Type(() => CspInmateWhereUniqueInput)
    where!: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;

    @Field(() => CspInmateCreateWithoutTemporaryStatusInput, {nullable:false})
    @Type(() => CspInmateCreateWithoutTemporaryStatusInput)
    create!: CspInmateCreateWithoutTemporaryStatusInput;
}
