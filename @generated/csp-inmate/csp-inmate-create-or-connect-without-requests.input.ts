import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { Type } from 'class-transformer';
import { CspInmateCreateWithoutRequestsInput } from './csp-inmate-create-without-requests.input';

@InputType()
export class CspInmateCreateOrConnectWithoutRequestsInput {

    @Field(() => CspInmateWhereUniqueInput, {nullable:false})
    @Type(() => CspInmateWhereUniqueInput)
    where!: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;

    @Field(() => CspInmateCreateWithoutRequestsInput, {nullable:false})
    @Type(() => CspInmateCreateWithoutRequestsInput)
    create!: CspInmateCreateWithoutRequestsInput;
}
