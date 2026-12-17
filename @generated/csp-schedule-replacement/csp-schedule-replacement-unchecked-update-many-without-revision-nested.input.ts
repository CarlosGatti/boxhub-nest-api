import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateWithoutRevisionInput } from './csp-schedule-replacement-create-without-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementCreateOrConnectWithoutRevisionInput } from './csp-schedule-replacement-create-or-connect-without-revision.input';
import { CspScheduleReplacementUpsertWithWhereUniqueWithoutRevisionInput } from './csp-schedule-replacement-upsert-with-where-unique-without-revision.input';
import { CspScheduleReplacementCreateManyRevisionInputEnvelope } from './csp-schedule-replacement-create-many-revision-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { CspScheduleReplacementUpdateWithWhereUniqueWithoutRevisionInput } from './csp-schedule-replacement-update-with-where-unique-without-revision.input';
import { CspScheduleReplacementUpdateManyWithWhereWithoutRevisionInput } from './csp-schedule-replacement-update-many-with-where-without-revision.input';
import { CspScheduleReplacementScalarWhereInput } from './csp-schedule-replacement-scalar-where.input';

@InputType()
export class CspScheduleReplacementUncheckedUpdateManyWithoutRevisionNestedInput {

    @Field(() => [CspScheduleReplacementCreateWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateWithoutRevisionInput)
    create?: Array<CspScheduleReplacementCreateWithoutRevisionInput>;

    @Field(() => [CspScheduleReplacementCreateOrConnectWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateOrConnectWithoutRevisionInput)
    connectOrCreate?: Array<CspScheduleReplacementCreateOrConnectWithoutRevisionInput>;

    @Field(() => [CspScheduleReplacementUpsertWithWhereUniqueWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleReplacementUpsertWithWhereUniqueWithoutRevisionInput)
    upsert?: Array<CspScheduleReplacementUpsertWithWhereUniqueWithoutRevisionInput>;

    @Field(() => CspScheduleReplacementCreateManyRevisionInputEnvelope, {nullable:true})
    @Type(() => CspScheduleReplacementCreateManyRevisionInputEnvelope)
    createMany?: CspScheduleReplacementCreateManyRevisionInputEnvelope;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementUpdateWithWhereUniqueWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleReplacementUpdateWithWhereUniqueWithoutRevisionInput)
    update?: Array<CspScheduleReplacementUpdateWithWhereUniqueWithoutRevisionInput>;

    @Field(() => [CspScheduleReplacementUpdateManyWithWhereWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleReplacementUpdateManyWithWhereWithoutRevisionInput)
    updateMany?: Array<CspScheduleReplacementUpdateManyWithWhereWithoutRevisionInput>;

    @Field(() => [CspScheduleReplacementScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleReplacementScalarWhereInput)
    deleteMany?: Array<CspScheduleReplacementScalarWhereInput>;
}
