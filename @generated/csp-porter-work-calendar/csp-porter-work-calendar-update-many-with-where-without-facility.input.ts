import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterWorkCalendarScalarWhereInput } from './csp-porter-work-calendar-scalar-where.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarUpdateManyMutationInput } from './csp-porter-work-calendar-update-many-mutation.input';

@InputType()
export class CspPorterWorkCalendarUpdateManyWithWhereWithoutFacilityInput {

    @Field(() => CspPorterWorkCalendarScalarWhereInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarScalarWhereInput)
    where!: CspPorterWorkCalendarScalarWhereInput;

    @Field(() => CspPorterWorkCalendarUpdateManyMutationInput, {nullable:false})
    @Type(() => CspPorterWorkCalendarUpdateManyMutationInput)
    data!: CspPorterWorkCalendarUpdateManyMutationInput;
}
