import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateCreateWithoutRequestsInput } from './csp-inmate-create-without-requests.input';
import { Type } from 'class-transformer';
import { CspInmateCreateOrConnectWithoutRequestsInput } from './csp-inmate-create-or-connect-without-requests.input';
import { CspInmateUpsertWithoutRequestsInput } from './csp-inmate-upsert-without-requests.input';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { CspInmateUpdateToOneWithWhereWithoutRequestsInput } from './csp-inmate-update-to-one-with-where-without-requests.input';

@InputType()
export class CspInmateUpdateOneRequiredWithoutRequestsNestedInput {

    @Field(() => CspInmateCreateWithoutRequestsInput, {nullable:true})
    @Type(() => CspInmateCreateWithoutRequestsInput)
    create?: CspInmateCreateWithoutRequestsInput;

    @Field(() => CspInmateCreateOrConnectWithoutRequestsInput, {nullable:true})
    @Type(() => CspInmateCreateOrConnectWithoutRequestsInput)
    connectOrCreate?: CspInmateCreateOrConnectWithoutRequestsInput;

    @Field(() => CspInmateUpsertWithoutRequestsInput, {nullable:true})
    @Type(() => CspInmateUpsertWithoutRequestsInput)
    upsert?: CspInmateUpsertWithoutRequestsInput;

    @Field(() => CspInmateWhereUniqueInput, {nullable:true})
    @Type(() => CspInmateWhereUniqueInput)
    connect?: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;

    @Field(() => CspInmateUpdateToOneWithWhereWithoutRequestsInput, {nullable:true})
    @Type(() => CspInmateUpdateToOneWithWhereWithoutRequestsInput)
    update?: CspInmateUpdateToOneWithWhereWithoutRequestsInput;
}
