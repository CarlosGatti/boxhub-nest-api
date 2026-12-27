import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterWorkCalendarCreateManyFacilityInput } from './csp-porter-work-calendar-create-many-facility.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterWorkCalendarCreateManyFacilityInputEnvelope {

    @Field(() => [CspPorterWorkCalendarCreateManyFacilityInput], {nullable:false})
    @Type(() => CspPorterWorkCalendarCreateManyFacilityInput)
    data!: Array<CspPorterWorkCalendarCreateManyFacilityInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
