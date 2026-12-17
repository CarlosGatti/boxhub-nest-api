import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutPostsInput } from './csp-schedule-unit-create-without-posts.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutPostsInput } from './csp-schedule-unit-create-or-connect-without-posts.input';
import { CspScheduleUnitUpsertWithoutPostsInput } from './csp-schedule-unit-upsert-without-posts.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { CspScheduleUnitUpdateToOneWithWhereWithoutPostsInput } from './csp-schedule-unit-update-to-one-with-where-without-posts.input';

@InputType()
export class CspScheduleUnitUpdateOneRequiredWithoutPostsNestedInput {

    @Field(() => CspScheduleUnitCreateWithoutPostsInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutPostsInput)
    create?: CspScheduleUnitCreateWithoutPostsInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutPostsInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutPostsInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutPostsInput;

    @Field(() => CspScheduleUnitUpsertWithoutPostsInput, {nullable:true})
    @Type(() => CspScheduleUnitUpsertWithoutPostsInput)
    upsert?: CspScheduleUnitUpsertWithoutPostsInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitUpdateToOneWithWhereWithoutPostsInput, {nullable:true})
    @Type(() => CspScheduleUnitUpdateToOneWithWhereWithoutPostsInput)
    update?: CspScheduleUnitUpdateToOneWithWhereWithoutPostsInput;
}
