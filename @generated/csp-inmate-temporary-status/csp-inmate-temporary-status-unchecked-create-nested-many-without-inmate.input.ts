import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusCreateWithoutInmateInput } from './csp-inmate-temporary-status-create-without-inmate.input';
import { Type } from 'class-transformer';
import { CspInmateTemporaryStatusCreateOrConnectWithoutInmateInput } from './csp-inmate-temporary-status-create-or-connect-without-inmate.input';
import { CspInmateTemporaryStatusCreateManyInmateInputEnvelope } from './csp-inmate-temporary-status-create-many-inmate-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspInmateTemporaryStatusWhereUniqueInput } from './csp-inmate-temporary-status-where-unique.input';

@InputType()
export class CspInmateTemporaryStatusUncheckedCreateNestedManyWithoutInmateInput {

    @Field(() => [CspInmateTemporaryStatusCreateWithoutInmateInput], {nullable:true})
    @Type(() => CspInmateTemporaryStatusCreateWithoutInmateInput)
    create?: Array<CspInmateTemporaryStatusCreateWithoutInmateInput>;

    @Field(() => [CspInmateTemporaryStatusCreateOrConnectWithoutInmateInput], {nullable:true})
    @Type(() => CspInmateTemporaryStatusCreateOrConnectWithoutInmateInput)
    connectOrCreate?: Array<CspInmateTemporaryStatusCreateOrConnectWithoutInmateInput>;

    @Field(() => CspInmateTemporaryStatusCreateManyInmateInputEnvelope, {nullable:true})
    @Type(() => CspInmateTemporaryStatusCreateManyInmateInputEnvelope)
    createMany?: CspInmateTemporaryStatusCreateManyInmateInputEnvelope;

    @Field(() => [CspInmateTemporaryStatusWhereUniqueInput], {nullable:true})
    @Type(() => CspInmateTemporaryStatusWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspInmateTemporaryStatusWhereUniqueInput, 'id'>>;
}
