import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateCreateWithoutTemporaryStatusInput } from './csp-inmate-create-without-temporary-status.input';
import { Type } from 'class-transformer';
import { CspInmateCreateOrConnectWithoutTemporaryStatusInput } from './csp-inmate-create-or-connect-without-temporary-status.input';
import { CspInmateUpsertWithoutTemporaryStatusInput } from './csp-inmate-upsert-without-temporary-status.input';
import { Prisma } from '@prisma/client';
import { CspInmateWhereUniqueInput } from './csp-inmate-where-unique.input';
import { CspInmateUpdateToOneWithWhereWithoutTemporaryStatusInput } from './csp-inmate-update-to-one-with-where-without-temporary-status.input';

@InputType()
export class CspInmateUpdateOneRequiredWithoutTemporaryStatusNestedInput {

    @Field(() => CspInmateCreateWithoutTemporaryStatusInput, {nullable:true})
    @Type(() => CspInmateCreateWithoutTemporaryStatusInput)
    create?: CspInmateCreateWithoutTemporaryStatusInput;

    @Field(() => CspInmateCreateOrConnectWithoutTemporaryStatusInput, {nullable:true})
    @Type(() => CspInmateCreateOrConnectWithoutTemporaryStatusInput)
    connectOrCreate?: CspInmateCreateOrConnectWithoutTemporaryStatusInput;

    @Field(() => CspInmateUpsertWithoutTemporaryStatusInput, {nullable:true})
    @Type(() => CspInmateUpsertWithoutTemporaryStatusInput)
    upsert?: CspInmateUpsertWithoutTemporaryStatusInput;

    @Field(() => CspInmateWhereUniqueInput, {nullable:true})
    @Type(() => CspInmateWhereUniqueInput)
    connect?: Prisma.AtLeast<CspInmateWhereUniqueInput, 'id' | 'facilityId_institutionalId'>;

    @Field(() => CspInmateUpdateToOneWithWhereWithoutTemporaryStatusInput, {nullable:true})
    @Type(() => CspInmateUpdateToOneWithWhereWithoutTemporaryStatusInput)
    update?: CspInmateUpdateToOneWithWhereWithoutTemporaryStatusInput;
}
