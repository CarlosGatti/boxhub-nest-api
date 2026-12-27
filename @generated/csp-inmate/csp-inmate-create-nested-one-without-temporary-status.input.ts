import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateCreateWithoutTemporaryStatusInput } from './csp-inmate-create-without-temporary-status.input';
import { Type } from 'class-transformer';
import { CspInmateCreateOrConnectWithoutTemporaryStatusInput } from './csp-inmate-create-or-connect-without-temporary-status.input';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';

@InputType()
export class CspInmateCreateNestedOneWithoutTemporaryStatusInput {

    @Field(() => CspInmateCreateWithoutTemporaryStatusInput, {nullable:true})
    @Type(() => CspInmateCreateWithoutTemporaryStatusInput)
    create?: CspInmateCreateWithoutTemporaryStatusInput;

    @Field(() => CspInmateCreateOrConnectWithoutTemporaryStatusInput, {nullable:true})
    @Type(() => CspInmateCreateOrConnectWithoutTemporaryStatusInput)
    connectOrCreate?: CspInmateCreateOrConnectWithoutTemporaryStatusInput;

    @Field(() => CspInmateWhereUniqueInput, {nullable:true})
    @Type(() => CspInmateWhereUniqueInput)
    connect?: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;
}
