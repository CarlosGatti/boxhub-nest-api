import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusCreateWithoutInmateInput } from './csp-inmate-temporary-status-create-without-inmate.input';
import { Type } from 'class-transformer';
import { CspInmateTemporaryStatusCreateOrConnectWithoutInmateInput } from './csp-inmate-temporary-status-create-or-connect-without-inmate.input';
import { CspInmateTemporaryStatusUpsertWithWhereUniqueWithoutInmateInput } from './csp-inmate-temporary-status-upsert-with-where-unique-without-inmate.input';
import { CspInmateTemporaryStatusCreateManyInmateInputEnvelope } from './csp-inmate-temporary-status-create-many-inmate-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspInmateTemporaryStatusWhereUniqueInput } from './csp-inmate-temporary-status-where-unique.input';
import { CspInmateTemporaryStatusUpdateWithWhereUniqueWithoutInmateInput } from './csp-inmate-temporary-status-update-with-where-unique-without-inmate.input';
import { CspInmateTemporaryStatusUpdateManyWithWhereWithoutInmateInput } from './csp-inmate-temporary-status-update-many-with-where-without-inmate.input';
import { CspInmateTemporaryStatusScalarWhereInput } from './csp-inmate-temporary-status-scalar-where.input';

@InputType()
export class CspInmateTemporaryStatusUncheckedUpdateManyWithoutInmateNestedInput {

    @Field(() => [CspInmateTemporaryStatusCreateWithoutInmateInput], {nullable:true})
    @Type(() => CspInmateTemporaryStatusCreateWithoutInmateInput)
    create?: Array<CspInmateTemporaryStatusCreateWithoutInmateInput>;

    @Field(() => [CspInmateTemporaryStatusCreateOrConnectWithoutInmateInput], {nullable:true})
    @Type(() => CspInmateTemporaryStatusCreateOrConnectWithoutInmateInput)
    connectOrCreate?: Array<CspInmateTemporaryStatusCreateOrConnectWithoutInmateInput>;

    @Field(() => [CspInmateTemporaryStatusUpsertWithWhereUniqueWithoutInmateInput], {nullable:true})
    @Type(() => CspInmateTemporaryStatusUpsertWithWhereUniqueWithoutInmateInput)
    upsert?: Array<CspInmateTemporaryStatusUpsertWithWhereUniqueWithoutInmateInput>;

    @Field(() => CspInmateTemporaryStatusCreateManyInmateInputEnvelope, {nullable:true})
    @Type(() => CspInmateTemporaryStatusCreateManyInmateInputEnvelope)
    createMany?: CspInmateTemporaryStatusCreateManyInmateInputEnvelope;

    @Field(() => [CspInmateTemporaryStatusWhereUniqueInput], {nullable:true})
    @Type(() => CspInmateTemporaryStatusWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspInmateTemporaryStatusWhereUniqueInput, 'id'>>;

    @Field(() => [CspInmateTemporaryStatusWhereUniqueInput], {nullable:true})
    @Type(() => CspInmateTemporaryStatusWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspInmateTemporaryStatusWhereUniqueInput, 'id'>>;

    @Field(() => [CspInmateTemporaryStatusWhereUniqueInput], {nullable:true})
    @Type(() => CspInmateTemporaryStatusWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspInmateTemporaryStatusWhereUniqueInput, 'id'>>;

    @Field(() => [CspInmateTemporaryStatusWhereUniqueInput], {nullable:true})
    @Type(() => CspInmateTemporaryStatusWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspInmateTemporaryStatusWhereUniqueInput, 'id'>>;

    @Field(() => [CspInmateTemporaryStatusUpdateWithWhereUniqueWithoutInmateInput], {nullable:true})
    @Type(() => CspInmateTemporaryStatusUpdateWithWhereUniqueWithoutInmateInput)
    update?: Array<CspInmateTemporaryStatusUpdateWithWhereUniqueWithoutInmateInput>;

    @Field(() => [CspInmateTemporaryStatusUpdateManyWithWhereWithoutInmateInput], {nullable:true})
    @Type(() => CspInmateTemporaryStatusUpdateManyWithWhereWithoutInmateInput)
    updateMany?: Array<CspInmateTemporaryStatusUpdateManyWithWhereWithoutInmateInput>;

    @Field(() => [CspInmateTemporaryStatusScalarWhereInput], {nullable:true})
    @Type(() => CspInmateTemporaryStatusScalarWhereInput)
    deleteMany?: Array<CspInmateTemporaryStatusScalarWhereInput>;
}
