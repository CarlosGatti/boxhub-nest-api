import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateCreateWithoutRequestsInput } from './csp-inmate-create-without-requests.input';
import { Type } from 'class-transformer';
import { CspInmateCreateOrConnectWithoutRequestsInput } from './csp-inmate-create-or-connect-without-requests.input';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';

@InputType()
export class CspInmateCreateNestedOneWithoutRequestsInput {

    @Field(() => CspInmateCreateWithoutRequestsInput, {nullable:true})
    @Type(() => CspInmateCreateWithoutRequestsInput)
    create?: CspInmateCreateWithoutRequestsInput;

    @Field(() => CspInmateCreateOrConnectWithoutRequestsInput, {nullable:true})
    @Type(() => CspInmateCreateOrConnectWithoutRequestsInput)
    connectOrCreate?: CspInmateCreateOrConnectWithoutRequestsInput;

    @Field(() => CspInmateWhereUniqueInput, {nullable:true})
    @Type(() => CspInmateWhereUniqueInput)
    connect?: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;
}
