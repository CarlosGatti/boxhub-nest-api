import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateWithoutRevisionInput } from './csp-schedule-replacement-create-without-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementCreateOrConnectWithoutRevisionInput } from './csp-schedule-replacement-create-or-connect-without-revision.input';
import { CspScheduleReplacementCreateManyRevisionInputEnvelope } from './csp-schedule-replacement-create-many-revision-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';

@InputType()
export class CspScheduleReplacementUncheckedCreateNestedManyWithoutRevisionInput {

    @Field(() => [CspScheduleReplacementCreateWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateWithoutRevisionInput)
    create?: Array<CspScheduleReplacementCreateWithoutRevisionInput>;

    @Field(() => [CspScheduleReplacementCreateOrConnectWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateOrConnectWithoutRevisionInput)
    connectOrCreate?: Array<CspScheduleReplacementCreateOrConnectWithoutRevisionInput>;

    @Field(() => CspScheduleReplacementCreateManyRevisionInputEnvelope, {nullable:true})
    @Type(() => CspScheduleReplacementCreateManyRevisionInputEnvelope)
    createMany?: CspScheduleReplacementCreateManyRevisionInputEnvelope;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;
}
